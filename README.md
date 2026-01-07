# 个人网站

这是一个使用纯HTML、CSS和JavaScript开发的个人网站，具备数据分析功能，可在互联网上访问。

## 功能特点

- **首页**：展示网站概览和主要功能入口
- **关于我**：个人简介和技能展示
- **作品集**：展示个人项目和作品
- **博客**：技术文章和个人见解
- **数据分析**：使用Chart.js实现的数据可视化功能，包括月度访问量柱状图、用户来源饼图和用户设备折线图

## 技术栈

- **前端**：纯HTML、CSS和JavaScript
- **数据可视化**：Chart.js
- **响应式设计**：适配不同设备屏幕
- **部署**：GitHub Pages（免费托管）

## 部署指南

### 1. 确保仓库存在

首先，确保在GitHub上存在名为`yuan`的仓库：

1. 登录GitHub账号
2. 点击右上角的"+"按钮，选择"New repository"
3. 仓库名称填写为`yuan`
4. 选择"Public"公开类型
5. 点击"Create repository"

### 2. 推送代码

在本地的personal-website目录中执行以下命令：

```bash
# 关联远程仓库
git remote add origin https://github.com/594224163/yuan.git

# 推送代码
git push -u origin main
```

### 3. 启用GitHub Pages

1. 在GitHub仓库页面，点击"Settings"选项卡
2. 在左侧菜单中点击"Pages"
3. 在"Source"部分，选择"main"分支，然后选择"/(root)"目录
4. 点击"Save"
5. 等待几分钟，GitHub Pages会生成您的网站

### 4. 访问您的网站

部署完成后，您可以通过以下URL访问您的网站：

```
https://594224163.github.io/yuan
```

## 网站更新

当您对网站进行修改后，只需执行以下命令即可更新部署：

```bash
git add .
git commit -m "Update website"
git push origin main
```

## 故障排除

### 推送失败
- 确保GitHub仓库已正确创建
- 确保您有推送权限
- 检查网络连接
- 尝试使用SSH连接代替HTTPS

### 网站不显示
- 确保GitHub Pages已正确配置
- 等待几分钟，GitHub Pages可能需要时间生成网站
- 检查浏览器控制台是否有错误

### 图表不显示
- 确保您的网络连接正常，能够加载Chart.js库
- 检查浏览器控制台是否有JavaScript错误

## 联系信息

如果您在部署过程中遇到问题，请参考GitHub Pages官方文档或联系网站开发者。