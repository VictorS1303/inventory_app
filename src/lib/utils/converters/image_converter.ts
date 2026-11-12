import sharp from "sharp"
import { toast } from '@/components/starwind/toast'

export const convertImageToWebp = async (
  rawImage: Buffer,
): Promise<Buffer> => {
  return await sharp(rawImage)
    .resize(200, 200, { fit: "cover" })
    .webp({ quality: 80 })
    .toBuffer()
}

export const convertAvatar = async (formData: FormData): Promise<Blob | null> =>
{
    const response = await fetch("/apis/api-convert-avatar", {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      const { error } = await response.json()
      toast({ title: "Error with photo", description: error, variant: "error" })
      return null
    }

    return response.blob()
}