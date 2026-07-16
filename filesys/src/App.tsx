import { Accessor, createEffect, createMemo, createSignal, For, Setter, Show, type Component } from 'solid-js';
import { data } from './data/mockData';
import { FileSystemNote, TreeFile, TreeFolder } from './data/types';
import { createStore, SetStoreFunction } from 'solid-js/store';

type TreePath = (string | number)[];

// Рекурсивная функция для отображения данных
// Отображает только директории начиная с листа
const TreeItem: Component<{
  node: FileSystemNote
  selectedFile: Accessor<TreeFile | null>
  path: TreePath
  setTree: SetStoreFunction<TreeFolder>
  setSelectedFile: Setter<TreeFile | null>
}> = (props) => {
  console.log("Render FileLeaf");

  const createFileName = (): string => {
    return props.node.name + (props.node.type == "file" ? "." + props.node.mimeType : '')
  }

  const toggleClick = (e: MouseEvent) => {
    e.stopPropagation();
    if (props.node.type === "folder") props.setTree(...props.path, "isOpen", (prev: boolean) => !prev);
    else props.setSelectedFile(props.node)
  }
  
  return (
    <div>
      <p onClick={toggleClick} style={{"background-color": props.node === props.selectedFile() ? "blue" : "white"}}>
        {props.node.type === "file" ? "📃" : !props.node.isOpen ? "📁" : "📂"}{" "}
        {createFileName()}
      </p>
      <Show when={props.node.type == "folder" && props.node.isOpen && props.node.children.length}>
        <div style={{ "margin-left": "30px"}}>
          <For each={(props.node as TreeFolder).children}>
            {(child, index) => (
              <TreeItem 
                node={child}
                selectedFile={props.selectedFile}
                path={[...props.path, "children", index()]}
                setTree={props.setTree} 
                setSelectedFile={props.setSelectedFile}
              />
            )}
          </For>
        </div>
      </Show>
    </div>
  )
}

const App = () => {
  console.log("Render FileTree");
  const [tree, setTree] = createStore(data);
  const [selectedFile, setSelectedFile] = createSignal<TreeFile | null>(null);

  const countFiles = (folder: FileSystemNote[]): number => {
    let totalCount = 0;
    folder.forEach(element => {
      if (element.type === "folder") totalCount += countFiles(element.children);
      else totalCount += 1;
    });
    return totalCount;
  }

  const count = createMemo(() => countFiles(tree.children)) ;

  const addTestFile = () => {
    setTree("children", (otherFiles) => [
      ...otherFiles, 
      {
        id: "25",
        name: "test",
        type: "file",
        size: 999999,
        mimeType: "test"
      }
    ])
  }

  return (
    <div style={{display: 'flex'}}>
      <div style={{display: "block", width: "33%"}}>
        {/* Отобразить все файлы детей, если они есть */}
        <For each={tree.children}>
          {(child, index) => (
            <TreeItem node={child} selectedFile={selectedFile} path={["children", index()]} setTree={setTree} setSelectedFile={setSelectedFile} />
          )}
        </For>
      </div>
      <div style={{display: 'block'}}>
        <p>
          <Show when={selectedFile() !== null} fallback={"Ничего не выбрано"}>
            Выбран файл: {selectedFile()?.name + "." + selectedFile()?.mimeType}
          </Show>
        </p>
        <p>
          Количество файлов: {count()}
        </p>
        <button onClick={addTestFile}>
          Добавить файл
        </button>
      </div>
    </div>
  )
}

export default App;
