import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from '../entities/task.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task) private tasksRepo: Repository<Task>,
  ) {}

  async findByUser(userId: number) {
    return this.tasksRepo.find({
      where: { user: { id: userId } },
      relations: ['user'],
    });
  }

  async create(title: string, description: string, userId: number) {
    const task = this.tasksRepo.create({
      title,
      description,
      user: { id: userId },
    });
    return this.tasksRepo.save(task);
  }
}