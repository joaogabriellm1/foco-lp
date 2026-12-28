import {
  useState,
  useEffect,
  useRef,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { Box, Flex, Text } from "@chakra-ui/react";
import Image from "next/image";
import type { Course } from "@prisma/client";

const STATUS_LABEL: Record<Course["status"], string> = {
  available: "Disponível",
  soon: "Em breve",
};

type FormData = Omit<Course, "id" | "createdAt" | "updatedAt">;

const EMPTY: FormData = {
  name: "",
  status: "available",
  summary: "",
  img: "",
  sortOrder: 0,
};

export default function AdminCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [form, setForm] = useState<FormData>(EMPTY);
  const [editId, setEditId] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/courses")
      .then((r) => r.json())
      .then(setCourses)
      .catch(() => {});
  }, []);

  async function load() {
    const r = await fetch("/api/courses");
    setCourses(await r.json());
  }

  function openNew() {
    setEditId(null);
    setForm(EMPTY);
    setError("");
    setShowModal(true);
  }

  function openEdit(c: Course) {
    setEditId(c.id);
    setForm({
      name: c.name,
      status: c.status,
      summary: c.summary,
      img: c.img,
      sortOrder: c.sortOrder,
    });
    setError("");
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setError("");
  }

  async function handleUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("image", file);
    const r = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await r.json();
    setUploading(false);
    if (data.url) setForm((f) => ({ ...f, img: data.url }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const url = editId ? `/api/courses/${editId}` : "/api/courses";
      const method = editId ? "PUT" : "POST";
      const r = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!r.ok) {
        const d = await r.json();
        setError(d.error ?? "Erro ao salvar");
        return;
      }
      await load();
      closeModal();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number, name: string) {
    if (!confirm(`Excluir o curso "${name}"?`)) return;
    await fetch(`/api/courses/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <Box minH="100vh" bg="#f4f7f9" p={{ base: 4, md: 8 }}>
      <Box maxW="900px" mx="auto">
        {/* Header */}
        <Flex justify="space-between" align="center" mb={8}>
          <Text fontSize="24px" fontWeight={700} color="#1B3252">
            Gerenciar Cursos
          </Text>
          <Box
            as="button"
            onClick={openNew}
            bg="#2DC08A"
            color="white"
            px={5}
            py={3}
            borderRadius="8px"
            fontWeight={600}
            fontSize="14px"
            cursor="pointer"
            _hover={{ bg: "#1E8A62" }}
            transition="background 0.2s"
          >
            + Novo Curso
          </Box>
        </Flex>

        {/* Table */}
        <Box bg="white" borderRadius="12px" overflow="hidden" boxShadow="sm">
          {courses.length === 0 ? (
            <Box p={10} textAlign="center" color="#888">
              Nenhum curso cadastrado ainda.
            </Box>
          ) : (
            <Box overflowX="auto">
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#f0f4f8" }}>
                    {["Imagem", "Nome", "Status", "Ordem", "Ações"].map((h) => (
                      <th
                        key={h}
                        style={{
                          padding: "12px 16px",
                          textAlign: "left",
                          fontSize: "13px",
                          fontWeight: 600,
                          color: "#555",
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {courses.map((c, i) => (
                    <tr
                      key={c.id}
                      style={{
                        borderTop: "1px solid #eee",
                        background: i % 2 === 0 ? "white" : "#fafafa",
                      }}
                    >
                      <td style={{ padding: "12px 16px" }}>
                        {c.img ? (
                          <Box
                            position="relative"
                            w="64px"
                            h="48px"
                            borderRadius="6px"
                            overflow="hidden"
                            flexShrink={0}
                          >
                            <Image
                              src={c.img}
                              alt={c.name}
                              fill
                              sizes="64px"
                              style={{ objectFit: "cover" }}
                            />
                          </Box>
                        ) : (
                          <Box
                            w="64px"
                            h="48px"
                            bg="#eee"
                            borderRadius="6px"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                          >
                            <Text fontSize="10px" color="#999">
                              sem foto
                            </Text>
                          </Box>
                        )}
                      </td>
                      <td
                        style={{
                          padding: "12px 16px",
                          fontSize: "14px",
                          color: "#222",
                        }}
                      >
                        {c.name}
                      </td>
                      <td style={{ padding: "12px 16px" }}>
                        <Box
                          display="inline-block"
                          px={2}
                          py={1}
                          borderRadius="4px"
                          fontSize="12px"
                          fontWeight={600}
                          bg={c.status === "available" ? "#EBF8F3" : "#FFF8E1"}
                          color={
                            c.status === "available" ? "#1E8A62" : "#B8860B"
                          }
                        >
                          {STATUS_LABEL[c.status]}
                        </Box>
                      </td>
                      <td
                        style={{
                          padding: "12px 16px",
                          fontSize: "14px",
                          color: "#555",
                        }}
                      >
                        {c.sortOrder}
                      </td>
                      <td style={{ padding: "12px 16px" }}>
                        <Flex gap={2}>
                          <Box
                            as="button"
                            onClick={() => openEdit(c)}
                            px={3}
                            py={1}
                            borderRadius="6px"
                            fontSize="13px"
                            fontWeight={500}
                            bg="#1B3252"
                            color="white"
                            cursor="pointer"
                            _hover={{ opacity: 0.85 }}
                          >
                            Editar
                          </Box>
                          <Box
                            as="button"
                            onClick={() => handleDelete(c.id, c.name)}
                            px={3}
                            py={1}
                            borderRadius="6px"
                            fontSize="13px"
                            fontWeight={500}
                            bg="#fee"
                            color="#c00"
                            cursor="pointer"
                            _hover={{ bg: "#fcc" }}
                          >
                            Excluir
                          </Box>
                        </Flex>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Box>
          )}
        </Box>
      </Box>

      {/* Modal */}
      {showModal && (
        <Box
          position="fixed"
          inset={0}
          zIndex={1000}
          display="flex"
          alignItems="center"
          justifyContent="center"
          style={{ background: "rgba(0,0,0,0.55)" }}
          onClick={(e) => e.target === e.currentTarget && closeModal()}
        >
          <Box
            bg="white"
            borderRadius="12px"
            p={8}
            w="full"
            maxW="520px"
            mx={4}
            boxShadow="xl"
          >
            <Text fontSize="18px" fontWeight={700} color="#1B3252" mb={6}>
              {editId ? "Editar Curso" : "Novo Curso"}
            </Text>

            <form onSubmit={handleSubmit}>
              <Flex flexDir="column" gap={4}>
                {/* Nome */}
                <Box>
                  <Text fontSize="13px" fontWeight={600} color="#444" mb={1}>
                    Nome do curso *
                  </Text>
                  <input
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    style={inputStyle}
                    placeholder="Ex: Uroanálise – Urina Tipo I"
                  />
                </Box>

                {/* Status */}
                <Box>
                  <Text fontSize="13px" fontWeight={600} color="#444" mb={1}>
                    Disponibilidade *
                  </Text>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        status: e.target.value as Course["status"],
                      }))
                    }
                    style={inputStyle}
                  >
                    <option value="available">Disponível</option>
                    <option value="soon">Em breve</option>
                  </select>
                </Box>

                {/* Ordem */}
                <Box>
                  <Text fontSize="13px" fontWeight={600} color="#444" mb={1}>
                    Ordem no carrossel
                  </Text>
                  <input
                    type="number"
                    min={0}
                    value={form.sortOrder}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        sortOrder: Number(e.target.value),
                      }))
                    }
                    style={{ ...inputStyle, width: "120px" }}
                  />
                  <Text fontSize="11px" color="#999" mt={1}>
                    Menor número aparece primeiro. Use 0, 1, 2…
                  </Text>
                </Box>

                {/* Descrição */}
                <Box>
                  <Text fontSize="13px" fontWeight={600} color="#444" mb={1}>
                    Descrição *
                  </Text>
                  <textarea
                    required
                    rows={3}
                    value={form.summary}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, summary: e.target.value }))
                    }
                    style={{ ...inputStyle, resize: "vertical" }}
                    placeholder="Breve descrição do conteúdo do curso..."
                  />
                </Box>

                {/* Imagem */}
                <Box>
                  <Text fontSize="13px" fontWeight={600} color="#444" mb={1}>
                    Imagem do card
                  </Text>
                  <Flex align="center" gap={3}>
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      style={{
                        ...btnStyle,
                        background: "#f0f4f8",
                        color: "#333",
                        border: "1px dashed #ccc",
                        flexShrink: 0,
                      }}
                    >
                      {uploading ? "Enviando…" : "Escolher arquivo"}
                    </button>
                    {form.img && (
                      <Box
                        position="relative"
                        w="48px"
                        h="36px"
                        borderRadius="4px"
                        overflow="hidden"
                        flexShrink={0}
                      >
                        <Image
                          src={form.img}
                          alt="preview"
                          fill
                          sizes="48px"
                          style={{ objectFit: "cover" }}
                        />
                      </Box>
                    )}
                    {form.img && (
                      <Text
                        fontSize="12px"
                        color="#666"
                        flex={1}
                        style={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {form.img.split("/").pop()}
                      </Text>
                    )}
                  </Flex>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={handleUpload}
                  />
                </Box>

                {error && (
                  <Text fontSize="13px" color="red.500">
                    {error}
                  </Text>
                )}

                <Flex gap={3} justify="flex-end" mt={2}>
                  <button
                    type="button"
                    onClick={closeModal}
                    style={{
                      ...btnStyle,
                      background: "#f0f4f8",
                      color: "#333",
                    }}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    style={{
                      ...btnStyle,
                      background: "#2DC08A",
                      color: "white",
                      opacity: saving ? 0.7 : 1,
                    }}
                  >
                    {saving ? "Salvando…" : "Salvar"}
                  </button>
                </Flex>
              </Flex>
            </form>
          </Box>
        </Box>
      )}
    </Box>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "8px 12px",
  borderRadius: "6px",
  border: "1px solid #d0d7de",
  fontSize: "14px",
  outline: "none",
  background: "white",
  fontFamily: "inherit",
};

const btnStyle: React.CSSProperties = {
  padding: "8px 20px",
  borderRadius: "8px",
  fontSize: "14px",
  fontWeight: 600,
  cursor: "pointer",
  border: "none",
  fontFamily: "inherit",
};
