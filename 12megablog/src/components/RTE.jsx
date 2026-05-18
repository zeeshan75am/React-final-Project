import React from 'react'
import { Editor } from '@tinymce/tinymce-react'
import { Controller } from 'react-hook-form'

export default function RTE({ name, control, label, defaultValue = "" }) {
  return (
    <div className="w-full">

      {label && (
        <label className="inline-block font-medium mb-1 pl-1 text-black">
          {label}
        </label>
      )}

      <Controller
        name={name || "content"}
        control={control}
        render={({ field: { onChange, value } }) => (
          
          <div className="w-full border-[1.5px] border-black/60 rounded-lg shadow-sm focus-within:border-black focus-within:shadow-md transition-all duration-200">

            <Editor
              apiKey="equpa55hsf6prcnpjh4rb5rtk5dsy0m0taqwvbninh26wlmd"
              value={value || defaultValue}
              init={{
                height: 500,
                menubar: true,
                plugins: [
                  "advlist autolink lists link image charmap preview anchor",
                  "searchreplace visualblocks code fullscreen",
                  "insertdatetime media table help wordcount"
                ],
                toolbar:
                  "undo redo | blocks | bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | image | removeformat | help",
                content_style:
                  "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }"
              }}
              onEditorChange={onChange}
            />

          </div>

        )}
      />

    </div>
  )
}