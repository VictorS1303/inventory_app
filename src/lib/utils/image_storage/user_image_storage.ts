
import { mkdir, writeFile, unlink } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import path from 'node:path'


const USER_IMAGE_DIRECTORY = path.join(
    process.cwd(),
    'public',
    'uploads',
    'users'
)

const USER_IMAGE_PUBLIC_PATH = '/uploads/users/'

const IMAGE_EXTENSIONS: Record<string, string> =
{
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp'
}


// SAVE USER IMAGE //
export const saveUserImage = async (file: File): Promise<string> =>
{
    const fileExtension = IMAGE_EXTENSIONS[file.type]

    if(!fileExtension)
    {
        throw new Error('Unsupported user image format.')
    }

    const fileName = `${randomUUID()}${fileExtension}`

    await mkdir(USER_IMAGE_DIRECTORY, { recursive: true })

    await writeFile(
        path.join(USER_IMAGE_DIRECTORY, fileName),
        Buffer.from(await file.arrayBuffer()),
        { flag: 'wx' }
    )

    return `${USER_IMAGE_PUBLIC_PATH}${fileName}`
}


// DELETE USER IMAGE //
export const deleteUserImage = async (imagePath: string): Promise<void> =>
{
    const fileName = path.basename(imagePath)

    if(
        imagePath !== `${USER_IMAGE_PUBLIC_PATH}${fileName}` ||
        !/^[0-9a-f-]{36}\.(jpg|png|webp)$/i.test(fileName)
    )
    {
        throw new Error('Invalid user image path.')
    }

    await unlink(
        path.join(USER_IMAGE_DIRECTORY, fileName)
    )
}
