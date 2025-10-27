import { getDatabase } from '@/lib/mongodb';
import { v4 as uuidv4 } from 'uuid';

function createSlug(title) {
  return title.toLowerCase().replace(/ /g, '-').replace(/[?!]/g, '');
}

export default async function handler(req, res) {
  try {
    const db = await getDatabase();
    const postsCollection = db.collection('posts');

    if (req.method === 'GET') {
      // Get all posts with optional filters
      const { category, search } = req.query;
      let query = {};

      if (category) {
        query.category = category;
      }

      if (search) {
        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { content: { $regex: search, $options: 'i' } }
        ];
      }

      const posts = await postsCollection
        .find(query)
        .sort({ created_at: -1 })
        .toArray();

      return res.status(200).json(posts);
    } else if (req.method === 'POST') {
      // Create a new post
      const { title, content, author, category, tags } = req.body;

      if (!title || !content || !author || !category) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const newPost = {
        id: uuidv4(),
        title,
        content,
        author,
        category,
        tags: tags || [],
        slug: createSlug(title),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      await postsCollection.insertOne(newPost);
      return res.status(201).json(newPost);
    } else {
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).json({ error: `Method ${req.method} not allowed` });
    }
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

// Need to install uuid package
export const config = {
  api: {
    externalResolver: true,
  },
};