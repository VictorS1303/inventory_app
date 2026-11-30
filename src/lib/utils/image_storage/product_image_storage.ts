import { getStore } from '@netlify/blobs'
import { randomUUID } from 'node:crypto'

const PRODUCT_IMAGE_PUBLIC_PATH = '/uploads/products'

export const IMAGE_EXTENSIONS: Record<string, string> =
{
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp'
}

const imageStore = getStore('inventory-images')

export const saveProductImage = async (file: File): Promise<string> =>
{
    const extension = IMAGE_EXTENSIONS[file.type]

    if(!extension)
    {
        throw new Error('Unsupported product image format.')
    }

    const fileName = `${randomUUID()}${extension}`

    await imageStore.set(
        `products/${fileName}`,
        Buffer.from(await file.arrayBuffer()),
        {
            metadata:
            {
                contentType: file.type
            }
        }
    )

    return `${PRODUCT_IMAGE_PUBLIC_PATH}/${fileName}`
}

export const deleteProductImage = async (imagePath: string): Promise<void> =>
{
    const fileName = imagePath.split('/').pop() ?? ''

    if(
        imagePath !== `${PRODUCT_IMAGE_PUBLIC_PATH}/${fileName}` ||
        !/^[0-9a-f-]{36}\.(jpg|png|webp)$/i.test(fileName)
    )
    {
        throw new Error('Invalid product image path.')
    }

    await imageStore.delete(`products/${fileName}`)
}