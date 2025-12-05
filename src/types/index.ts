export interface PostMeta {
  title: string;
  date: string;
  description: string;
  tags: string[];
}

export interface Post {
  slug: string;
  meta: PostMeta;
  content: string;
}
