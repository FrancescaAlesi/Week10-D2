import { Card, Col } from "react-bootstrap";

const euro = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
});

const SingleBook = ({ book, isSelected, onSelect }) => {
    return (
      <Col xs={12} sm={6} lg={4}>
        <Card
          className={"h-100 book-cover" + (isSelected ? " selected" : "")}
          onClick={() => onSelect(book.asin)}
        >
          <Card.Img variant="top" src={book.img} alt={book.title} />
          <Card.Body className="d-flex flex-column justify-content-between">
            <Card.Title className="fs-6 fw-bold">{book.title}</Card.Title>
            <Card.Text className="mb-0">{euro.format(book.price)}</Card.Text>
          </Card.Body>
        </Card>
      </Col>
    );
}

export default SingleBook;