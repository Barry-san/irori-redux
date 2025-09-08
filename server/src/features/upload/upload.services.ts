import { S3, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { MAX_FILE_SIZE_IN_BYTES } from "@server/constants";
import { HTTPException } from "hono/http-exception";
import { StatusCodes } from "http-status-codes";
import { ENV } from "server/ENV";
import { nanoid } from "nanoid";

async function getPresignedURL(file: File) {
  const fileSize = file.size;
  const fileExtension = file.name.split(".").pop();
  const fileKey = nanoid(12) + "." + fileExtension;
  if (fileSize > MAX_FILE_SIZE_IN_BYTES) {
    throw new HTTPException(StatusCodes.BAD_REQUEST, {
      message: "File size is too large",
    });
  }
  const client = new S3({
    region: "auto",
    endpoint: `https://53e7c54b42a176b5d94d305c16404643.r2.cloudflarestorage.com/irori`,
    credentials: {
      accessKeyId: ENV.ACCESS_KEY_ID,
      secretAccessKey: ENV.SECRET_ACCESS_KEY,
    },
  });

  const cmd = new PutObjectCommand({
    Bucket: ".",
    Key: fileKey,
    ContentLength: fileSize,
    ContentType: file.type,
  });

  const signedUrl = await getSignedUrl(client, cmd, { expiresIn: 600 });
  const photoUrl = `${ENV.R2_PUBLIC_URL}/${fileKey}`;
  return { signedUrl, photoUrl };
}

export default { getPresignedURL };
