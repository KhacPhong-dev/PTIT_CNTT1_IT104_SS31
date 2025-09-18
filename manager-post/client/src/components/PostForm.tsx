import { Modal, Form, Input, message } from "antd";
import axios from "axios";
import { useEffect } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  editingPost: any | null;
}

const PostForm = ({ open, onClose, onSuccess, editingPost }: Props) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (editingPost) {
      form.setFieldsValue(editingPost);
    } else {
      form.resetFields();
    }
  }, [editingPost, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editingPost) {
        await axios.put(`http://localhost:3000/posts/${editingPost.id}`, values);
        message.success("Cập nhật bài viết thành công");
      } else {
        await axios.post("http://localhost:3000/posts", { ...values, status: "Đã xuất bản" });
        message.success("Thêm bài viết thành công");
      }
      onClose();
      onSuccess();
    } catch (error) {
      message.error("Lỗi khi lưu bài viết");
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      onOk={handleSubmit}
      okText={editingPost ? "Cập nhật" : "Xuất bản"}
      cancelText="Hủy"
      title={editingPost ? "Cập nhật bài viết" : "Thêm mới bài viết"}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="title"
          label="Tên bài viết"
          rules={[{ required: true, message: "Tên bài viết không được để trống" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="image"
          label="Hình ảnh"
          rules={[{ required: true, message: "Hình ảnh không được để trống" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="content"
          label="Nội dung (Markdown)"
          rules={[{ required: true, message: "Nội dung không được để trống" }]}
        >
          <Input.TextArea
            rows={6}
            placeholder="Nhập nội dung bằng Markdown, ví dụ: **in đậm**, *in nghiêng*, [link](https://...)"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default PostForm;
