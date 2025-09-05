import { useState } from "react";
import Pagination from 'react-bootstrap/Pagination';
import {
    Container,
    Row,
    Col,
    Button,
    Table,
    Form,
    Modal,
} from "react-bootstrap";

interface Contacts {
    key: string;
    name: string;
    phone: string;
}

export default function DefaultLayout() {
    const [contact, setContacts] = useState<Contacts[]>([
        { key: "1", name: "Nguyễn Văn A", phone: "0989340652" },
        { key: "2", name: "Lê Thị B", phone: "0866171066" },
    ]);
    const [search, setSearch] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState<Contacts | null>(null);
    const [form, setForm] = useState({ name: "", phone: "" });


    const handleAdd = () => {
        setEditing(null);
        setForm({ name: "", phone: "" });
        setShowModal(true);
    };

    const handleEdit = (emp: Contacts) => {
        setEditing(emp);
        setForm({ name: emp.name, phone: emp.phone });
        setShowModal(true);
    };

    const handleDelete = (key: string) => {
        setContacts((prev) => prev.filter((e) => e.key !== key));
    };

    const handleSave = () => {
        if (!form.name || !form.phone) {
            alert("Vui lòng nhập đủ thông tin!");
            return;
        }

        // if(form.phone != "10"){
        //     alert("Số đt phải có 10 số")
        //     return;
        // }
        if (editing) {
            setContacts((prev) =>
                prev.map((e) =>
                    e.key === editing.key ? { ...e, ...form } : e
                )
            );
        } else {
            setContacts((prev) => [
                ...prev,
                { key: Date.now().toString(), name: form.name, phone: form.phone },
            ]);
        }
        setShowModal(false);
    };

    const filtered = contact.filter((e) =>
        e.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <Container fluid style={{ height: "100vh" }}>
            <Row>
                <Col>
                    <Container fluid className="p-3 bg-light rounded">
                        <div style={{ backgroundColor: "green", padding: '5px', color: 'white' }}>
                            <h1 className="fw-bold d-flex justify-content-center">Quản lý liên hệ</h1>
                        </div>
                        <div className="d-flex justify-content-end align-items-center mb-3">

                            <div className="d-flex flex-column align-items-end pt-4">
                                <Button variant="primary" className="mb-2" onClick={handleAdd} style={{ backgroundColor: 'green' }}>
                                    Thêm mới liên hệ
                                </Button>
                            </div>
                        </div>

                        <h1 style={{ color: 'green', paddingBottom: '30px' }}>Danh sách liên hệ</h1>
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    <th>Tên</th>
                                    <th>Số điện thoại</th>
                                    <th>Hành động</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((item) => (
                                    <tr key={item.key}>
                                        <td>{item.name}</td>
                                        <td>{item.phone}</td>
                                        <td>
                                            <Button variant="warning" size="sm" className="me-2" onClick={() => handleEdit(item)}>
                                                Sửa
                                            </Button>
                                            <Button variant="danger" size="sm" onClick={() => handleDelete(item.key)}>
                                                Xóa
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                        <Pagination style={{ display: "flex", justifyContent: 'flex-end' }}>
                            <Pagination.First />
                            <Pagination.Prev />
                            <Pagination.Item>{1}</Pagination.Item>
                            <Pagination.Ellipsis />

                            <Pagination.Item>{10}</Pagination.Item>
                            <Pagination.Item>{11}</Pagination.Item>
                            <Pagination.Item active>{12}</Pagination.Item>
                            <Pagination.Item>{13}</Pagination.Item>
                            <Pagination.Item disabled>{14}</Pagination.Item>

                            <Pagination.Ellipsis />
                            <Pagination.Item>{20}</Pagination.Item>
                            <Pagination.Next />
                            <Pagination.Last />
                        </Pagination>
                    </Container>

                </Col>
            </Row>

            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>{editing ? "Sửa liên hệ" : "Thêm mới liên hệ"}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Tên</Form.Label>
                            <Form.Control
                                type="text"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Số điện thoại</Form.Label>
                            <Form.Control
                                type="text"
                                value={form.phone}
                                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                name="phone"
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>
                        Hủy
                    </Button>
                    <Button variant="primary" onClick={handleSave}>
                        {editing ? "Cập nhật" : "Thêm mới"}
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
}
