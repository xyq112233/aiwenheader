// 富文本编辑器
// 创建编辑器函数，创建工具栏函数
const { createEditor, createToolbar } = window.wangEditor

//编辑器配置对象
const editorConfig = {
  // 占位符
  placeholder: '发布文章内容...',
  //编辑器变化时回调函数
  onChange(editor) {
    //获取富文本内容
    const html = editor.getHtml()
    // console.log('editor content', html)
    // 也可以同步到 <textarea>
    document.querySelector('.publish-content').value = html
  },
}
//创建编辑器
const editor = createEditor({
  // 编辑器的创建位置
  selector: '#editor-container',
  // 初始化内容
  html: '<p><br></p>',
  // 编辑器配置对象
  config: editorConfig,
  // 编辑器模式
  mode: 'default', // or 'simple'
})

//工具栏配置对象
const toolbarConfig = {}
//创建工具栏
const toolbar = createToolbar({
  // 绑定编辑器
  editor,
  //工具栏的创建位置
  selector: '#toolbar-container',
  //工具栏配置对象
  config: toolbarConfig,
  //工具栏模式
  mode: 'default', // or 'simple'
})