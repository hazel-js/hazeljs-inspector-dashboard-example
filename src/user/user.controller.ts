import { Controller, Get, Param } from '@hazeljs/core';

const MOCK_USERS = [
  { id: '1', name: 'Alice', email: 'alice@example.com' },
  { id: '2', name: 'Bob', email: 'bob@example.com' },
  { id: '3', name: 'Carol', email: 'carol@example.com' },
];

@Controller('/api/users')
export class UserController {
  @Get()
  list() {
    return { users: MOCK_USERS };
  }

  @Get('/:id')
  getById(@Param('id') id: string) {
    const user = MOCK_USERS.find((u) => u.id === id);
    if (!user) return { error: 'Not found' };
    return user;
  }
}
