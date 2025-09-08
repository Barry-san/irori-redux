// import { MAX_IMAGE_SIZE } from "@client/constants";

import { Spinner } from "@client/common/Loader";
import { requests } from "@client/lib/requests";
import axios from "axios";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { usePostContext } from "..";

export function ImageUpload() {
  const { setPost, post } = usePostContext()!;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | undefined>();
  const [uploadComplete, setUploadProgress] = useState(false);

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    const file = files?.[0];

    if (!file) return;
    const formdata = new FormData();
    formdata.append("file", file);
    setSelectedImage(URL.createObjectURL(file));

    const res = await requests.put("/upload", formdata);
    const uploadLink = res.data.signedUrl;

    await axios
      .put(uploadLink, file, {})
      .then(() => {
        setUploadProgress(true);
        setPost({ ...post, coverImage: res.data.photoUrl });
      })
      .catch((e) => {
        console.log(e);
        setUploadProgress(false);
        toast.error("Image upload failed. Please try again.");
      });
  }

  return (
    <div
      className="border border-dashed border-foreground p-3"
      onClick={() => {
        inputRef.current?.click();
      }}
    >
      <div>
        <h2 className="font-display text-center font-medium text-lg">
          Cover image
        </h2>
        {selectedImage ? (
          <div className="relative">
            {!uploadComplete && (
              <div className="absolute w-full bg-foreground/50 top-0 bottom-0 place-content-center">
                <p className="text-center text-background-200 font-medium">
                  Uploading...
                </p>
                <Spinner />
              </div>
            )}
            <img src={selectedImage} width={300} />
          </div>
        ) : (
          <article className="text-sm font-display text-center">
            <p className="font-display text-sm">Upload a cover image</p>
            <p>max size 5mb</p>
          </article>
        )}
      </div>
      <input
        type="file"
        accept="image/*"
        max={1000000}
        hidden
        ref={inputRef}
        onChange={handleChange}
      />
    </div>
  );
}
