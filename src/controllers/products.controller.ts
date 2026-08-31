import { FastifyReply, FastifyRequest } from "fastify";
import { productFilters } from "../types";
import { getProducts } from "../services/products.service";

export const listProducts = async ( request: FastifyRequest<{Querystring:productFilters}>, reply: FastifyReply) =>{

    const result = await getProducts(request.query);
    reply.send(result);
}