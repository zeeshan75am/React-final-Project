import React, { useCallback, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE, Select } from "..";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import conf from "../../conf/conf";

export default function PostForm({ post }) {
    const [imageError, setImageError] = useState(false);
    const [imageUrl, setImageUrl] = useState(null);
    
    const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);

    // Effect to load image URL when post has featuredImage
    useEffect(() => {
        if (post && post.featuredImage) {
            // Direct URL for Frankfurt region
            const url = `https://fra.cloud.appwrite.io/v1/storage/buckets/${conf.appwriteBucketId}/files/${post.featuredImage}/view?project=${conf.appwriteProjectId}`;
            console.log("Loading image URL:", url);
            setImageUrl(url);
            setImageError(false);
        }
    }, [post]);

    const submit = async (data) => {
        if (!userData) {
            alert("Please log in first (or refresh the page). User data is missing.");
            return;
        }
        if (post) {
            const file = data.image[0] ? await appwriteService.uploadFile(data.image[0]) : null;

            if (file) {
                appwriteService.deleteFile(post.featuredImage);
            }

            const dbPost = await appwriteService.updatePost(post.$id, {
                ...data,
                featuredImage: file ? file.$id : undefined,
            });

            if (dbPost) {
                navigate(`/post/${dbPost.$id}`);
            }
        } else {
            const file = await appwriteService.uploadFile(data.image[0]);
            console.log("UPLOADED FILE:", file)

            if (file) {
                const fileId = file.$id;
                data.featuredImage = fileId;
                const dbPost = await appwriteService.createPost({ ...data, userId: userData.$id });
                  
                if (dbPost) {
                    navigate(`/post/${dbPost.$id}`);
                } else {
                    alert("Failed to create post. Please check Appwrite Database permissions.");
                }
            } else {
                alert("Failed to upload image. Please check Appwrite Storage Bucket permissions (set to 'Any').");
            }
        }
    };

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string")
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");

        return "";
    }, []);

    React.useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    return (
        <form onSubmit={handleSubmit(submit, (errors) => alert("Please fill in the missing fields: " + Object.keys(errors).join(", ")))} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && post.featuredImage && (
                    <div className="w-full mb-4">
                        <img
                            src={imageUrl || `https://fra.cloud.appwrite.io/v1/storage/buckets/${conf.appwriteBucketId}/files/${post.featuredImage}/view?project=${conf.appwriteProjectId}`}
                            alt={post.title}
                            className="rounded-lg"
                            style={{ width: '100%', height: 'auto', maxHeight: '300px', objectFit: 'cover' }}
                            onError={(e) => {
                                console.error("❌ Image failed to load for ID:", post.featuredImage);
                                console.error("Failed URL:", imageUrl);
                                setImageError(true);
                                e.target.onerror = null;
                                e.target.src = "https://via.placeholder.com/400x300?text=Image+Not+Found";
                            }}
                            onLoad={() => {
                                console.log("✅ Image loaded successfully:", post.featuredImage);
                                setImageError(false);
                            }}
                        />
                        {imageError && (
                            <p className="text-red-500 text-xs mt-1 text-center">
                                Image not found. ID: {post.featuredImage}
                            </p>
                        )}
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
    );
}