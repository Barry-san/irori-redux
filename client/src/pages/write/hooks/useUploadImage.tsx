import { requests } from "@client/lib/requests";
// import { useMutation } from "@tanstack/react-query";

export async function useUploadImage(image: File) {
  const formdata = new FormData();
  formdata.append("file", image);
  const res = await requests.postForm("/upload", formdata);
  console.log(res);
}
