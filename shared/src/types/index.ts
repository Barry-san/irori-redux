export type ApiResponse = {
  message: string;
  success: true;
};

export type Optional<T> = { [P in keyof T]?: T[P] };

export type Post = {
  id: string;
  title: string;
  createdAt: string;
  content: string;
  authorId: string;
  authorName: string;
};

export type User = {
  id: string;
  username: string;
  email: string;
  createdAt: string;
  isVerified: boolean;
  profileImage?: string;
  // followers : User[]
};
