"use client";
import { useState } from "react";
import styles from "./styles.module.scss";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useAppDispatch } from "@/shared/hooks/useRedux";
import { createNews } from "@/services/store/newSlice/utils";
import { useRouter } from "next/navigation";

const CreateNewsForm = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const previewUrl = URL.createObjectURL(selectedFile);
      setPreview(previewUrl);
    }
  };

  const handleSubmit = async () => {
    if (!title || !content) {
      alert("Пожалуйста, заполните все поля");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("text", content);
      if (file) formData.append("image", file);

      await dispatch(createNews(formData)).unwrap();
      router.push("/admin/news");
      setTitle("");
      setContent("");
      setFile(null);
      setPreview(null);
    } catch (err: any) {
      alert(err || "Ошибка при создании новости");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.createNewsForm}>
      <h2 className={styles.title}>Создание новости</h2>

      <CustomInput
        value={title}
        setValue={setTitle}
        label="Заголовок"
        paddings="15px 15px"
        placeHolder="Введите заголовок новости"
      />

      <div className={styles.imageUploadWrapper}>
        <label className={styles.imageLabel}>
          <span className={styles.imageLabelText}>
            {file ? `Файл: ${file.name}` : "Загрузить изображение"}
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className={styles.hiddenInput}
          />
        </label>

        {preview && (
          <div className={styles.previewWrapper}>
            <img src={preview} alt="Preview" className={styles.previewImage} />
            <CustomButton
              onClick={() => {
                setFile(null);
                setPreview(null);
              }}
              text="Удалить"
              variant="red_solid"
            />
          </div>
        )}
      </div>

      <CustomInput
        value={content}
        setValue={setContent}
        label="Описание"
        paddings="10px 15px"
        height="400px"
        placeHolder="Введите текст новости"
        textarea
      />
<div>
      <CustomButton text={loading ? "Создание..." : "Создать новость"} onClick={handleSubmit} />

</div>
    </div>
  );
};

export default CreateNewsForm;
