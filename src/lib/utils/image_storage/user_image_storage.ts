import { getStore } from '@netlify/blobs'
import { randomUUID } from 'node:crypto'

const USER_IMAGE_PUBLIC_PATH = '/uploads/users/'

const IMAGE_EXTENSIONS: Record<string, string> =
{
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp'
}

const imageStore = getStore('inventory-images')

// SAVE USER IMAGE //
export const saveUserImage = async (file: File): Promise<string> =>
{
    const fileExtension = IMAGE_EXTENSIONS[file.type]

    if(!fileExtension)
    {
        throw new Error('Unsupported user image format.')
    }

    const fileName = `${randomUUID()}${fileExtension}`

    await imageStore.set(
        `users/${fileName}`,
        Buffer.from(await file.arrayBuffer()),
        {
            metadata:
            {
                contentType: file.type
            }
        }
    )

    return `${USER_IMAGE_PUBLIC_PATH}${fileName}`
}


// DELETE USER IMAGE //
export const deleteUserImage = async (imagePath: string): Promise<void> =>
{
    const fileName = imagePath.split('/').pop() ?? ''

    if(
        imagePath !== `${USER_IMAGE_PUBLIC_PATH}${fileName}` ||
        !/^[0-9a-f-]{36}\.(jpg|png|webp)$/i.test(fileName)
    )
    {
        throw new Error('Invalid user image path.')
    }

    await imageStore.delete(`users/${fileName}`)
}