# 个人网站部署指南

本指南将帮助您将个人网站部署到GitHub Pages，使其在互联网上可访问。

## 前提条件

- 已安装Git
- 拥有GitHub账号

## 部署步骤

### 1. 创建GitHub仓库

1. 登录GitHub账号
2. 点击右上角的"+"按钮，选择"New repository"
3. 填写仓库名称，例如"personal-website"
4. 选择仓库类型为"Public"
5. 点击"Create repository"

### 2. 关联本地仓库与GitHub仓库

在本地的personal-website目录中执行以下命令：

```bash
git remote add origin https://github.com/your-username/personal-website.git
git branch -M main
git push -u origin main
```

**注意**：将`your-username`替换为您的GitHub用户名。

### 3. 启用GitHub Pages

1. 在GitHub仓库页面，点击"Settings"选项卡
2. 在左侧菜单中点击"Pages"
3. 在"Source"部分，选择"main"分支，然后选择"/(root)"目录
4. 点击"Save"
5. 等待几分钟，GitHub Pages会生成您的网站

### 4. 访问您的网站

部署完成后，您可以通过以下URL访问您的网站：

```
https://your-username.github.io/personal-website
```

**注意**：将`your-username`替换为您的GitHub用户名。

## 网站更新

当您对网站进行修改后，只需执行以下命令即可更新部署：

```bash
git add .
git commit -m "Update website"
git push origin main
```

## 技术说明

- 网站使用纯HTML、CSS和JavaScript开发
- 数据分析功能使用Chart.js实现
- 响应式设计，适配不同设备屏幕
- 免费托管在GitHub Pages上

## 故障排除

### 网站不显示
- 确保GitHub Pages已正确配置
- 等待几分钟，GitHub Pages可能需要时间生成网站
- 检查浏览器控制台是否有错误

### 图表不显示
- 确保您的网络连接正常，能够加载Chart.js库
- 检查浏览器控制台是否有JavaScript错误

### 响应式设计问题
- 在不同设备上测试网站
- 检查CSS媒体查询是否正确配置

## 联系信息

如果您在部署过程中遇到问题，请参考GitHub Pages官方文档或联系网站开发者。