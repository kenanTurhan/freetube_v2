// posts/dto/create-post.dto.ts
export class CreatePostDto {
  //userId: string; // UUID
  tile: string;
  description?: string;
  ville?: string;
  pays?: string;
  lattitude?: number;
  longitude?: number;
  prive?: boolean;
}
