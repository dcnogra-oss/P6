import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';

@Injectable()
export class LostItemsService {
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

  async createLostItem(data: {
    item_name: string;
    description: string;
    date_lost: string;
    user_id: number;
    status?: string;
  }) {
    const status = data.status ?? 'missing';
    const [result] = await this.pool().execute<OkPacket>(
      'INSERT INTO Lost_Items (item_name, description, date_lost, user_id, status) VALUES (?, ?, ?, ?, ?)',
      [data.item_name, data.description, data.date_lost, data.user_id, status],
    );
    return this.findById(result.insertId);
  }

  async findById(id: number) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT lost_item_id, item_name, description, date_lost, user_id, status, created_at, updated_at FROM Lost_Items WHERE lost_item_id = ?',
      [id],
    );
    return rows[0];
  }

  async getAll() {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT lost_item_id, item_name, description, date_lost, user_id, status, created_at, updated_at FROM Lost_Items',
    );
    return rows;
  }

  async updateLostItem(
    id: number,
    partial: {
      item_name?: string;
      description?: string;
      date_lost?: string;
      user_id?: number;
      status?: string;
    },
  ) {
    const fields: string[] = [];
    const values: any[] = [];

    if (partial.item_name !== undefined) {
      fields.push('item_name = ?');
      values.push(partial.item_name);
    }
    if (partial.description !== undefined) {
      fields.push('description = ?');
      values.push(partial.description);
    }
    if (partial.date_lost !== undefined) {
      fields.push('date_lost = ?');
      values.push(partial.date_lost);
    }
    if (partial.user_id !== undefined) {
      fields.push('user_id = ?');
      values.push(partial.user_id);
    }
    if (partial.status !== undefined) {
      fields.push('status = ?');
      values.push(partial.status);
    }

    if (fields.length === 0) return await this.findById(id);

    values.push(id);
    const sql = `UPDATE Lost_Items SET ${fields.join(', ')} WHERE lost_item_id = ?`;
    await this.pool().execute(sql, values);
    return this.findById(id);
  }

  async deleteLostItem(id: number) {
    const [res] = await this.pool().execute<OkPacket>(
      'DELETE FROM Lost_Items WHERE lost_item_id = ?',
      [id],
    );
    return res.affectedRows > 0;
  }
}