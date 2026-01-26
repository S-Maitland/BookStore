import { Injectable, Scope } from "@nestjs/common";
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber } from "class-validator";
import { AppResponse } from "src/application/common/requests/app-response";
import { RequestHandler } from "src/application/common/requests/request-handler";
import { BookEntity } from "src/core/entities/book-entity";
import { DataSource } from "typeorm";

export class RecoverDeletedBookCommand {
    @ApiProperty({ description: 'The ID of the book to recover' })
    @IsNumber()
    @IsNotEmpty()
    id: number;
}

@Injectable({
    scope: Scope.REQUEST,
})
export class RecoverDeletedBookCommandHandler implements RequestHandler<RecoverDeletedBookCommand> {
    constructor(private readonly dataSource: DataSource) { }

    async handle(request: RecoverDeletedBookCommand): Promise<AppResponse> {
        const book = await this.dataSource.getRepository(BookEntity).restore(request.id);

        if (!book) {
            return {
                status: 404,
                message: 'Book not found',
            }
        }

        return {
            status: 200,
            message: 'Book recovered successfully',
        }
    }
}