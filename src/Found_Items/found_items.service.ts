import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket, OkPacket } from 'mysql2';

@Injectable()
export class FoundItemsService {
  constructor(private db: DatabaseService) {}

  private pool = () => this.db.getPool();

  async createFoundItem(data: {
    item_name: string;
    description: string;
    date_found: string;
    found_by: number;
    status?: string;
  }) {
    const status = data.status ?? 'unclaimed';
    const [result] = await this.pool().execute<OkPacket>(
      'INSERT INTO Found_Items (item_name, description, date_found, found_by, status) VALUES (?, ?, ?, ?, ?)',
      [data.item_name, data.description, data.date_found, data.found_by, status],
    );
    return this.findById(result.insertId);
  }

  async findById(id: number) {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT found_item_id, item_name, description, date_found, found_by, status, created_at, updated_at FROM Found_Items WHERE found_item_id = ?',
      [id],
    );
    return rows[0];
  }

  async getAll() {
    const [rows] = await this.pool().execute<RowDataPacket[]>(
      'SELECT found_item_id, item_name, description, date_found, found_by, status, created_at, updated_at FROM Found_Items',
    );
    return rows;
  }

  async updateFoundItem(
    id: number,
    partial: {
      item_name?: string;
      description?: string;
      date_found?: string;
      found_by?: number;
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
    if (partial.date_found !== undefined) {
      fields.push('date_found = ?');
      values.push(partial.date_found);
    }
    if (partial.found_by !== undefined) {
      fields.push('found_by = ?');
      values.push(partial.found_by);
    }
    if (partial.status !== undefined) {
      fields.push('status = ?');
      values.push(partial.status);
    }

    if (fields.length === 0) return await this.findById(id);

    values.push(id);
    const sql = `UPDATE Found_Items SET ${fields.join(', ')} WHERE found_item_id = ?`;
    await this.pool().execute(sql, values);
    return this.findById(id);
  }

  async deleteFoundItem(id: number) {
    const [res] = await this.pool().execute<OkPacket>(
      'DELETE FROM Found_Items WHERE found_item_id = ?',
      [id],
    );
    return res.affectedRows > 0;
  }
}