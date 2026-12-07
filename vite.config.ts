import vue from '@vitejs/plugin-vue'
import path from 'path'
import { defineConfig, loadEnv } from 'vite'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import Icons from 'unplugin-icons/vite'
import { FileSystemIconLoader } from 'unplugin-icons/loaders'
import IconResolver from 'unplugin-icons/resolver'
// import { viteMockServe } from 'vite-plugin-mock'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  return {
    plugins: [
      vue(),
      AutoImport({
        resolvers: [ElementPlusResolver()],
        // 生成的类型声明放到 src 下，自动被 tsconfig.app.json 的 include 覆盖
        dts: 'src/auto-imports.d.ts',
      }),
      Components({
        resolvers: [
          ElementPlusResolver(),
          IconResolver({
            customCollections: ['local'],
          }),
        ],
        dts: 'src/components.d.ts',
      }),
      Icons({
        compiler: 'vue3',
        customCollections: {
          local: FileSystemIconLoader('./src/assets/icons', svg =>
            svg.replace(/^<svg /, '<svg fill="currentColor" '),
          ),
        },
      })
      // viteMockServe({
      //   mockPath: 'mock', // 指定存放 mock 文件的目录（默认就是根目录 mock/）
      // })
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
    server: {
      port: Number(env.VITE_PORT) || 3000,
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:10086',
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/api/, '')
        }
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          // 注意：末尾的分号不能省略
          additionalData: `@use "@/styles/variables.scss" as *;`,
        },
      },
    },
  }
})
