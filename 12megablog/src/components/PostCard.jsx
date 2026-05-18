import React from 'react'
import appwriteService from "../appwrite/config"
import { Link } from 'react-router-dom'
import { motion } from "framer-motion"

function PostCard({ $id, title, featuredImage }) {

    const rotations = [
        "rotate-[-4deg]",
        "rotate-[3deg]",
        "rotate-[-2deg]",
        "rotate-[5deg]"
    ]

    const randomRotate =
        rotations[Math.floor(Math.random() * rotations.length)]

    return (

        <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 100 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1 }}
            whileHover={{
                scale: 1.05,
                rotate: 0,
                y: -10
            }}
            viewport={{ once: true }}
            className={randomRotate}
        >

            <Link to={`/post/${$id}`}>

                <div
                    className="
                    w-full
                    bg-white/10
                    backdrop-blur-lg
                    border border-white/20
                    rounded-3xl
                    overflow-hidden
                    shadow-2xl
                    transition-all
                    duration-500
                    hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)]
                "
                >

                    <div className='w-full h-[320px] overflow-hidden'>

                        <img
                            src={appwriteService.getFilePreview(featuredImage)}
                            alt={title}
                            className="
                                w-full
                                h-full
                                object-cover
                                transition-transform
                                duration-700
                                hover:scale-110
                            "
                        />

                    </div>

                    <div className='p-5'>

                        <h2 className='text-2xl font-extrabold text-white tracking-wide'>
                            {title}
                        </h2>

                    </div>

                </div>

            </Link>

        </motion.div>
    )
}

export default PostCard