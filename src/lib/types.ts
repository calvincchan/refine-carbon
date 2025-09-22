export type BlogPost = {
  id: string;
  title: string;
  content: string;
  category: string;
  status: string;
  createdAt: string;
};

export type Category = {
  id: string;
  title: string;
};

export type BlogPostWithCategory = BlogPost & {
  category: Category;
};