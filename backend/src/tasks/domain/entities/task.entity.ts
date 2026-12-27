import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Account } from "../../../accounts/domain/entities/account.entity";
import { TaskStatus } from "../task-status";

@Entity("tasks")
export class Task {
  @PrimaryGeneratedColumn({ comment: "ID" })
  id: number;

  @Column({ type: "varchar", length: 100, comment: "タイトル" })
  title: string;

  @Column({ type: "text", nullable: true, comment: "詳細" })
  description: string | null;

  @Column({ type: "enum", enum: TaskStatus, default: TaskStatus.TODO, comment: "状態" })
  status: TaskStatus;

  @Column({ name: "due_date", type: "date", nullable: true, comment: "期限" })
  dueDate: string | null;

  @Column({ name: "account_id", type: "int", comment: "持ち主のアカウントID" })
  accountId: number;

  @ManyToOne(() => Account, (account) => account.tasks, {
    nullable: false,
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "account_id" })
  account: Account;

  @CreateDateColumn({ name: "created_at", type: "timestamptz", comment: "作成日時" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz", comment: "更新日時" })
  updatedAt: Date;
}
