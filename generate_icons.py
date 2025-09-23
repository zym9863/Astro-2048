"""
PWA图标生成器
使用icon.png生成PWA所需的各种尺寸图标
"""

from PIL import Image
import os


def generate_pwa_icons(source_icon_path, output_dir='public/icons'):
    """
    根据源图标生成PWA所需的各种尺寸图标
    
    Args:
        source_icon_path: 源图标路径 (icon.png)
        output_dir: 输出目录
    """
    
    # PWA图标尺寸列表
    icon_sizes = [
        # Android icons
        72, 96, 128, 144, 152, 192, 384, 512,
        # iOS icons  
        57, 60, 72, 76, 114, 120, 144, 152, 180,
        # Windows tiles
        70, 150, 310,
        # Favicon sizes
        16, 32, 48, 64
    ]
    
    # 确保输出目录存在
    os.makedirs(output_dir, exist_ok=True)
    
    # 检查源图标是否存在
    if not os.path.exists(source_icon_path):
        print(f"错误: 源图标文件 '{source_icon_path}' 不存在!")
        return False
    
    try:
        # 打开源图标
        print(f"正在处理源图标: {source_icon_path}")
        source_image = Image.open(source_icon_path)
        
        # 转换为RGBA模式以支持透明度
        if source_image.mode != 'RGBA':
            source_image = source_image.convert('RGBA')
        
        print(f"源图标尺寸: {source_image.size}")
        
        # 生成各种尺寸的图标
        for size in icon_sizes:
            # 调整图像尺寸
            resized_image = source_image.resize((size, size), Image.Resampling.LANCZOS)
            
            # 生成PNG文件
            png_filename = f"icon-{size}x{size}.png"
            png_path = os.path.join(output_dir, png_filename)
            resized_image.save(png_path, 'PNG', optimize=True)
            print(f"生成: {png_path}")
        
        # 生成特殊文件
        # Apple touch icon (180x180)
        apple_icon = source_image.resize((180, 180), Image.Resampling.LANCZOS)
        apple_icon_path = os.path.join(output_dir, "apple-touch-icon.png")
        apple_icon.save(apple_icon_path, 'PNG', optimize=True)
        print(f"生成: {apple_icon_path}")
        
        # Favicon ICO (包含多个尺寸)
        favicon_sizes = [(16, 16), (32, 32), (48, 48)]
        favicon_images = []
        for size in favicon_sizes:
            favicon_img = source_image.resize(size, Image.Resampling.LANCZOS)
            favicon_images.append(favicon_img)
        
        favicon_path = os.path.join('public', 'favicon.ico')
        favicon_images[0].save(
            favicon_path, 
            format='ICO', 
            sizes=[(img.width, img.height) for img in favicon_images],
            append_images=favicon_images[1:]
        )
        print(f"生成: {favicon_path}")
        
        # 生成maskable icon (512x512 with padding)
        maskable_size = 512
        padding = maskable_size // 8  # 12.5% padding as recommended
        
        # 创建带内边距的maskable图标
        maskable_bg = Image.new('RGBA', (maskable_size, maskable_size), (255, 255, 255, 0))
        icon_size = maskable_size - 2 * padding
        maskable_icon = source_image.resize((icon_size, icon_size), Image.Resampling.LANCZOS)
        
        # 居中放置图标
        offset = ((maskable_size - icon_size) // 2, (maskable_size - icon_size) // 2)
        maskable_bg.paste(maskable_icon, offset, maskable_icon)
        
        maskable_path = os.path.join(output_dir, "icon-512x512-maskable.png")
        maskable_bg.save(maskable_path, 'PNG', optimize=True)
        print(f"生成: {maskable_path}")
        
        print(f"\n✅ 图标生成完成! 共生成 {len(icon_sizes) + 3} 个文件")
        print(f"输出目录: {output_dir}")
        
        return True
        
    except Exception as e:
        print(f"❌ 生成图标时出错: {str(e)}")
        return False


def main():
    """主函数"""
    print("=== PWA图标生成器 ===\n")
    
    # 源图标路径
    source_icon = "icon.png"
    
    # 生成图标
    success = generate_pwa_icons(source_icon)
    
    if success:
        print("\n🎉 所有图标已成功生成!")
        print("\n下一步:")
        print("1. 检查 public/icons/ 目录中的生成文件")
        print("2. 更新 manifest.json 中的图标配置")
        print("3. 在 HTML 中添加相应的 meta 标签")
    else:
        print("\n❌ 图标生成失败!")
        print("请确保:")
        print("1. icon.png 文件存在于项目根目录")
        print("2. 已安装 Pillow 库: pip install Pillow")


if __name__ == "__main__":
    main()