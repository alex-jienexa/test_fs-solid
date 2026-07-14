type NodeType = "folder" | "note"

interface TreeNode {
    id: string;
    name: string;
    type: NodeType;
    children?: TreeNode[]; // Доступно только для type = folder
}

export var MockTree: TreeNode[] = [
    
]