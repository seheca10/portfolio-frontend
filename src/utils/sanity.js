import { createClient } from '@sanity/client'

export const sanity = createClient({
  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID,
  dataset: import.meta.env.PUBLIC_SANITY_DATASET,
  apiVersion: '2026-01-01',
  useCdn: true,
})

export async function getProfile() {
  return sanity.fetch(`
    *[_type == "profile"][0]{
        ...,
        profileImage
    }
  `)
}

export async function getProjects() {
  return sanity.fetch(`
    *[_type == "project"]{
      ...,
      'image': image.asset->url
    }
  `)
}

export async function getSkills() {
  return sanity.fetch(`
    *[_type == "skills"][0]{
        ...
    }
  `)
}

export async function getExperience() {
  return sanity.fetch(`
    *[_type == "experience"][0]{
        ...
    }
  `)
}

export async function getPosts() {
  return sanity.fetch(`
    *[_type == "post"] | order(publishedAt desc){
      ...,
      'image': coverImage.asset->url,
      categories[]{
        ...,
        categoryName
      },
      content,
      "slug": slug.current
    }
  `)
}