import { BadRequestException, NotFoundException } from "@nestjs/common";
import { TaskService } from "./task.service";

describe("TaskService", () => {
  // 本物のDBの代わりに使うニセモノ（モック）
  const repository = {
    save: jest.fn(),
    findOneBy: jest.fn(),
    remove: jest.fn(),
    find: jest.fn(),
  };
  const service = new TaskService(repository as any);

  beforeEach(() => jest.resetAllMocks());

  it("R-05: タイトルが空白だけなら登録できない", async () => {
    await expect(service.create(1, { title: "   " })).rejects.toThrow(BadRequestException);
    expect(repository.save).not.toHaveBeenCalled();
  });

  it("R-05: タイトルは100文字まで登録できる", async () => {
    await service.create(1, { title: "a".repeat(100) });
    expect(repository.save).toHaveBeenCalled();
  });

  it("R-05: タイトルが101文字なら登録できない", async () => {
    await expect(service.create(1, { title: "a".repeat(101) })).rejects.toThrow(
      BadRequestException,
    );
  });

  it("R-04: 他人のタスクは削除できない", async () => {
    repository.findOneBy.mockResolvedValue(null);
    await expect(service.remove(2, 10)).rejects.toThrow(NotFoundException);
    expect(repository.findOneBy).toHaveBeenCalledWith({ id: 10, accountId: 2 });
    expect(repository.remove).not.toHaveBeenCalled();
  });

  it("R-07: 存在しない日付は登録できない", async () => {
    await expect(service.create(1, { title: "a", dueDate: "2027-02-30" })).rejects.toThrow(
      BadRequestException,
    );
  });
});
