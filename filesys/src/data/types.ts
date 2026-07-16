export type FileSystemNote = TreeFile | TreeFolder;

export interface TreeFile {
    id: string;
    name: string;
    type: "file";
    size: number; // Размер файла в байтах
    mimeType: string;
}

export interface TreeFolder {
    id: string;
    name: string;
    type: "folder";
    isOpen?: boolean;
    children: FileSystemNote[];
}
