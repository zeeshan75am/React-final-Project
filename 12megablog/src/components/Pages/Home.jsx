import React, { useEffect, useState } from 'react'
import appwriteService from "../../appwrite/config";
import { Container, PostCard } from '../index'
import { motion } from "framer-motion"

function Home() {

    const [posts, setPosts] = useState([])

    useEffect(() => {

        appwriteService.getPosts().then((posts) => {

            if (posts) {
                setPosts(posts.documents)
            }

        })

    }, [])

    if (posts.length === 0) {

        return (

            <div className="rounded w-full py-16 text-center bg-yellow-500 text-black">

                <Container>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="text-center mb-10 text-black"
                    >
                    </motion.div>

                </Container>

            </div>
        )
    }

    return (

        <div className="relative w-full min-h-screen overflow-hidden">

            <div className="absolute inset-0 bg-[url('/blog-bg.jpg')] bg-cover bg-center scale-105"></div>

            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

            <div className="relative z-10 w-full py-14">

                <Container>

                    <div
                        className="
                        text-center 
                        mb-16 
                        text-white 
                        opacity-0 
                        scale-75 
                        animate-[zoomIn_1.8s_ease-out_forwards]
                    "
                    >

                        <h1 className="text-7xl font-extrabold tracking-wide text-black drop-shadow-2xl">
                            Welcome to My Blog
                        </h1>

                        <p className="text-2xl mt-4 text-white">
                            Here are my latest posts and thoughts
                        </p>

                    </div>

                    <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">

                        {posts.map((post) => (

                            <div
                                key={post.$id}
                                className="break-inside-avoid mb-8"
                            >

                                <PostCard
                                    $id={post.$id}
                                    title={post.title}
                                    featuredImage={post.featuredImage}
                                />

                            </div>

                        ))}

                    </div>

                </Container>

            </div>

        </div>
    )
}

export default Home