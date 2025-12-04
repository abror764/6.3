import { Injectable, HttpException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class OrderService {
    private orders: any[] = [];
    private id = 1;

    constructor(private http: HttpService) { }

    async validateUser(userId: number) {
        const res = await firstValueFrom(
            this.http.get('http://localhost:3001/users')
        );
        const users = res.data;
        return users.find((u) => u.id === userId);
    }

    async validateProduct(productId: number) {
        const res = await firstValueFrom(
            this.http.get('http://localhost:3002/products')
        );
        const products = res.data;
        return products.find((p) => p.id === productId);
    }

    async createOrder(dto: any) {
        const { userId, productId } = dto;

        const user = await this.validateUser(userId);
        if (!user) throw new HttpException('User topilmadi', 400);

        const product = await this.validateProduct(productId);
        if (!product) throw new HttpException('Product topilmadi', 400);

        const order = {
            id: this.id++,
            userId,
            productId,
            createdAt: new Date(),
        };

        this.orders.push(order);
        return order;
    }

    getOrders() {
        return this.orders;
    }
}
