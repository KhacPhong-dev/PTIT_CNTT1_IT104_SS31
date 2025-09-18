import { useEffect, useState } from "react";
import { Table, Button, Tag, Modal, Space } from "antd";
import axios from "axios";
import PostForm from "./PostForm";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Post {
  id: number;
  title: string;
  image: string;
  content: string;
  status: string;
}

const PostList = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [blockPost, setBlockPost] = useState<Post | null>(null);

  const fetchPosts = async () => {
    setLoading(true);
    const res = await axios.get("http://localhost:3000/posts");
    setPosts(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: number) => {
    await axios.delete(`http://localhost:3000/posts/${id}`);
    fetchPosts();
  };

  const handleBlock = async () => {
    if (!blockPost) return;
    const newStatus = blockPost.status === "Đã xuất bản" ? "Chặn" : "Đã xuất bản";
    await axios.patch(`http://localhost:3000/posts/${blockPost.id}`, {
      status: newStatus,
    });
    setBlockPost(null);
    fetchPosts();
  };

  const columns = [
    { title: "STT", dataIndex: "id", key: "id" },
    { title: "Tiêu đề", dataIndex: "title", key: "title" },
    {
      title: "Hình ảnh",
      dataIndex: "image",
      render: (src: string) => <img src={src} alt="img" width={40} />,
    },
    {
      title: "Nội dung",
      dataIndex: "content",
      key: "content",
      render: (text: string) => (
        <div style={{ maxWidth: 300, overflow: "hidden" }}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {text}
          </ReactMarkdown>
        </div>
      ),
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      render: (status: string) => (
        <Tag color={status === "Đã xuất bản" ? "green" : "red"}>{status}</Tag>
      ),
    },
    {
      title: "Chức năng",
      render: (_: any, record: Post) => (
        <Space>
          <Button
            type="primary"
            onClick={() => {
              setEditingPost(record);
              setIsFormOpen(true);
            }}
          >
            Sửa
          </Button>
          <Button danger onClick={() => handleDelete(record.id)}>
            Xóa
          </Button>
          <Button onClick={() => setBlockPost(record)}>
            {record.status === "Đã xuất bản" ? "Chặn" : "Bỏ chặn"}
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <Button
        type="primary"
        onClick={() => {
          setEditingPost(null);
          setIsFormOpen(true);
        }}
      >
        Thêm mới bài viết
      </Button>
      <Table
        dataSource={posts}
        columns={columns}
        rowKey="id"
        loading={loading}
        style={{ marginTop: 20 }}
      />

      <PostForm
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSuccess={fetchPosts}
        editingPost={editingPost}
      />

      <Modal
        open={!!blockPost}
        onCancel={() => setBlockPost(null)}
        onOk={handleBlock}
        okText="Xác nhận"
        cancelText="Hủy"
      >
        <p>
          Bạn có chắc chắn muốn{" "}
          {blockPost?.status === "Đã xuất bản" ? "chặn" : "bỏ chặn"} bài viết này?
        </p>
      </Modal>
    </div>
  );
};

export default PostList;
