import { Card } from "flowbite-react";
import { Link } from "react-router-dom";

export default function CardComponent({ categoryProduct }) {
    return (
    <Link to={`/product/category/${categoryProduct.id}`}>
    <Card
        className="w-50"
        imgAlt="Meaningful alt text for an image that is not purely decorative"
        imgSrc={categoryProduct.image}
        >
        <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {categoryProduct.name}
        </h5>
    </Card>
    </Link>
    );
}