export interface ImageUploadResponse {
  status: number | string;
  message: string;
  image: Image;
}

export interface ImageUploadById {
  body: ImageUploadBody
  access: string
}

export interface Image {
  id: number;
  imageUri: string;
  bucket: string;
  document: string;
  date: string;
  fileType: FileType;
}

export interface FileType {
  id: number;
  name: string;
}

export interface ImageUploadBody {
  typeName: string;
}
