import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Task } from "../domain/entities/task.entity";
import { TaskStatus } from "../domain/task-status";
import { CreateTaskInput } from "../interface/requests/create-task.input";
import { UpdateTaskInput } from "../interface/requests/update-task.input";

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private readonly repository: Repository<Task>,
  ) {}

  // R-04: 自分のタスクだけを返す
  findAll(accountId: number, status?: TaskStatus | null): Promise<Task[]> {
    return this.repository.find({
      where: { accountId, ...(status ? { status } : {}) },
      // 期限が近い順（期限なしは最後）、同じ期限なら新しい順
      order: { dueDate: { direction: "ASC", nulls: "LAST" }, id: "DESC" },
    });
  }

  async create(accountId: number, input: CreateTaskInput): Promise<Task> {
    return this.repository.save({
      title: this.validateTitle(input.title),
      description: this.validateDescription(input.description),
      dueDate: this.validateDueDate(input.dueDate),
      accountId,
    });
  }

  async update(accountId: number, input: UpdateTaskInput): Promise<Task> {
    const task = await this.findOwn(accountId, input.id);
    // undefined（指定なし）の項目は変えない。null は「空にする」
    if (input.title != null) task.title = this.validateTitle(input.title);
    if (input.description !== undefined) {
      task.description = this.validateDescription(input.description);
    }
    if (input.status != null) task.status = input.status;
    if (input.dueDate !== undefined) task.dueDate = this.validateDueDate(input.dueDate);
    return this.repository.save(task);
  }

  async remove(accountId: number, id: number): Promise<boolean> {
    const task = await this.findOwn(accountId, id);
    await this.repository.remove(task);
    return true;
  }

  // R-04: 他人のタスクは「存在しない」扱いにする
  private async findOwn(accountId: number, id: number): Promise<Task> {
    const task = await this.repository.findOneBy({ id, accountId });
    if (!task) throw new NotFoundException("タスクが見つかりません");
    return task;
  }

  // R-05: タイトルは必須で 100 文字まで
  private validateTitle(title: string): string {
    const trimmed = title.trim();
    if (trimmed.length === 0 || trimmed.length > 100) {
      throw new BadRequestException("タイトルは1〜100文字で入力してください");
    }
    return trimmed;
  }

  // R-06: 詳細は 1000 文字まで
  private validateDescription(description?: string | null): string | null {
    if (description && description.length > 1000) {
      throw new BadRequestException("詳細は1000文字以内で入力してください");
    }
    return description || null;
  }

  // R-07: 期限は実在する日付（YYYY-MM-DD）
  private validateDueDate(dueDate?: string | null): string | null {
    if (!dueDate) return null;
    const date = new Date(`${dueDate}T00:00:00Z`);
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== dueDate) {
      throw new BadRequestException("期限は YYYY-MM-DD 形式の正しい日付で入力してください");
    }
    return dueDate;
  }
}
