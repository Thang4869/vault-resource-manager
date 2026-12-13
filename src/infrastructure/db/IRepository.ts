export interface IRepository<T, TKey = string> {
  findById(id: TKey): Promise<T | undefined>;
  findAll(): Promise<T[]>;
  save(entity: T): Promise<T>;
  saveMany(entities: T[]): Promise<void>;
  delete(id: TKey): Promise<void>;
  clear(): Promise<void>;
  count(): Promise<number>;
}
