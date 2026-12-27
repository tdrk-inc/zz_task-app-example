import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Task } from "../../../tasks/domain/entities/task.entity";

@Entity("accounts")
export class Account {
  @PrimaryGeneratedColumn({ comment: "ID" })
  id: number;

  @Column({ name: "login_id", type: "varchar", length: 50, unique: true, comment: "ログインID" })
  loginId: string;

  @Column({ type: "text", comment: "ハッシュ化したパスワード" })
  password: string;

  @CreateDateColumn({ name: "created_at", type: "timestamptz", comment: "作成日時" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz", comment: "更新日時" })
  updatedAt: Date;

  @OneToMany(() => Task, (task) => task.account)
  tasks: Task[];
}
