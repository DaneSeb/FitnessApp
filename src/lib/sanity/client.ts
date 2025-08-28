import {createClient} from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url';

// Client safe config
export const config = {
  projectId: "w68kklzk",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
};

export const client = createClient(config);

// Admin level client, used for backend operations
const adminConfig = {
    ...config,
    token: process.env.SANITY_API_TOKEN,
};
export const adminClient = createClient(adminConfig);

// Image URL builder
const builder = imageUrlBuilder(client);
export const urlFor = (source: any) => builder.image(source);