import { Body, Controller, Get, Post } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { UseGuards } from '@nestjs/common';
import { Request } from '@nestjs/common';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  getTasks(@Request() req) {
    return this.tasksService.findByUser(req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  createTask(
    @Request() req,
    @Body() body: { title: string; description: string },
  ) {
    return this.tasksService.create(
      body.title,
      body.description,
      req.user.userId,
    );
  }
}
