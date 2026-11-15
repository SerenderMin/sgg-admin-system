// mock/user.mock.ts
export default {
  // 匹配 GET /api/user?id=xxx
  '/api/user': {
    method: 'GET',
    response: ({ query }: { query: Record<string, string> }) => {
      // 这里可以方便地获取查询参数
      const userId = query.id || '1'
      return {
        code: 200,
        data: {
          id: userId,
          name: 'John Doe',
          email: 'john.doe@example.com',
        },
      }
    },
  },
  // 匹配 POST /api/login
  '/api/login': {
    method: 'POST',
    response: {
      code: 200,
      message: '登录成功',
      data: { token: 'mock-token-abcdefg' },
    },
  },
}