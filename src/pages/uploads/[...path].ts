
import type { APIRoute } from 'astro'
import { getStore } from '@netlify/blobs'

const imageStore = getStore('inventory-images')

const IMAGE_EXTENSIONS: Record<string, string> =
{
    jpg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp'
}

export const GET: APIRoute = async ({ params }) =>
{
    const imagePath = params.path ?? ''
    const [directory, fileName, ...remainingPath] = imagePath.split('/')

    if(
        !['users', 'products', 'categories'].includes(directory) ||
        !fileName ||
        remainingPath.length > 0 ||
        !/^[a-z0-9_-]+\.(jpg|png|webp)$/i.test(fileName)
    )
    {
        return new Response('Not found', { status: 404 })
    }

    const extension = fileName.split('.').pop()?.toLowerCase() ?? ''
    const contentType = IMAGE_EXTENSIONS[extension]

    const image = await imageStore.get(
        `${directory}/${fileName}`,
        {
            type: 'arrayBuffer',
            consistency: 'strong'
        }
    )

    if(!image)
    {
        return new Response('Image not found', { status: 404 })
    }

    return new Response(image, {
        headers:
        {
            'Content-Type': contentType,
            'Cache-Control': 'public, max-age=31536000, immutable'
        }
    })
}
