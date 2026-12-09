import { useState } from "react";
import {
  Button,
  ButtonGroup,
  Col,
  Container,
  Form,
  Row,
} from "react-bootstrap";
import fantasyBooks from "../data/fantasy.json";
import SingleBook from "./SingleBook";
import CommentArea from "./CommentArea";

const initialFilters = {
  searchQuery: "",
  maxPrice: "all",
};

const Catalogo = () => {
  const [filters, setFilters] = useState(initialFilters);
  const [order, setOrder] = useState("title");
  const [selectedAsin, setSelectedAsin] = useState(null);

  const handleChange = (formControl) => {
    const { name, value } = formControl.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: value,
    }));
  };

  const handleSelectBook = (asin) => {
    setSelectedAsin((prevSelectedAsin) =>
      prevSelectedAsin === asin ? null : asin,
    );
  };

  const filteredBooks = fantasyBooks.filter((book) => {
    const matchesTitle = book.title
      .toLowerCase()
      .includes(filters.searchQuery.toLowerCase());
    const matchesPrice =
      filters.maxPrice === "all" || book.price <= Number(filters.maxPrice);
    return matchesTitle && matchesPrice;
  });

  const orderedBooks = filteredBooks.toSorted((a, b) =>
    order === "asc"
      ? a.price - b.price
      : order === "desc"
        ? b.price - a.price
        : a.title.localeCompare(b.title),
  );

  return (
    <Container className="my-4">
      <Row className="g-4">
        {/* Colonna sinistra: Filtri e Griglia Libri */}
        <Col xs={12} md={8}>
          <Row className="g-3 mb-3">
            <Col xs={12} md={8}>
              <Form.Group controlId="searchQuery">
                <Form.Label>Cerca un libro</Form.Label>
                <Form.Control
                  type="search"
                  name="searchQuery"
                  value={filters.searchQuery}
                  onChange={handleChange}
                  placeholder="Titolo..."
                />
              </Form.Group>
            </Col>

            <Col xs={12} md={4}>
              <Form.Group controlId="maxPrice">
                <Form.Label>Prezzo massimo</Form.Label>
                <Form.Select
                  name="maxPrice"
                  value={filters.maxPrice}
                  onChange={handleChange}
                >
                  <option value="all">Tutti</option>
                  <option value="10">Fino a 10 €</option>
                  <option value="15">Fino a 15 €</option>
                  <option value="20">Fino a 20 €</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <ButtonGroup className="mb-3">
            <Button
              variant={order === "title" ? "dark" : "outline-dark"}
              onClick={() => setOrder("title")}
            >
              Titolo
            </Button>

            <Button
              variant={order === "asc" ? "dark" : "outline-dark"}
              onClick={() => setOrder("asc")}
            >
              Prezzo ↑
            </Button>

            <Button
              variant={order === "desc" ? "dark" : "outline-dark"}
              onClick={() => setOrder( "desc")}
            >
              Prezzo ↓
            </Button>
          </ButtonGroup>

          <p className="text-muted small mb-3">
            {orderedBooks.length} libri trovati
          </p>

          <Row className="g-3">
            {orderedBooks.map((book) => (
              <SingleBook
                key={book.asin}
                book={book}
                isSelected={selectedAsin === book.asin}
                onSelect={handleSelectBook}
              />
            ))}
          </Row>
        </Col>

        {/* Colonna destra: Sezione Recensioni sempre visibile */}
        <Col xs={12} md={4}>
          <div className="sticky-top pt-2">
            {selectedAsin ? (
              <CommentArea asin={selectedAsin} />
            ) : (
              <p className="text-muted">
                Seleziona un libro per leggerne le recensioni.
              </p>
            )}
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Catalogo;
