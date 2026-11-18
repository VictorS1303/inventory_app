
import { mkdir, writeFile, unlink } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import path from 'node:path'

const PRODUCT_IMAGE_DIRECTORY = path.join(
    process.cwd(),
    'public',
    'uploads',
    'products'
)

const PRODUCT_IMAGE_PUBLIC_PATH = '/uploads/products'

export const IMAGE_EXTENSIONS: Record<string, string> =
{
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp'
}

export const saveProductImage = async (file: File): Promise<string> =>
{
    const extension = IMAGE_EXTENSIONS[file.type]

    if(!extension)
    {
        throw new Error('Unsupported product image format.')
    }

    const fileName = `${randomUUID()}${extension}`

    await mkdir(PRODUCT_IMAGE_DIRECTORY, { recursive: true })

    await writeFile(
        path.join(PRODUCT_IMAGE_DIRECTORY, fileName),
        Buffer.from(await file.arrayBuffer()),
        { flag: 'wx' }
    )

    return `${PRODUCT_IMAGE_PUBLIC_PATH}/${fileName}`
}

export const deleteProductImage = async (imagePath: string): Promise<void> =>
{
    const fileName = path.basename(imagePath)

    if(imagePath !== `${PRODUCT_IMAGE_PUBLIC_PATH}/${fileName}`)
    {
        throw new Error('Invalid product image path.')
    }

    await unlink(path.join(PRODUCT_IMAGE_DIRECTORY, fileName))
}
