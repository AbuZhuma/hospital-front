"use client";

import { useMemo, useState, useCallback } from "react";
import { useAppSelector, useAppDispatch } from "@/shared/hooks/useRedux";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import CustomSelector from "@/shared/ui/dynamicUi/customSelector/CustomSelector";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import styles from "./styles.module.scss";
import { createSubDepartment } from "@/services/store/departmentSlice/utils";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

type ContentType = "text1" | "text2" | "img1" | "img2";

interface ContentItem {
  id: string;
  type: ContentType;
  content: string;
  file?: File;
  previewUrl?: string;
}

const contentTypeLabels = new Map<ContentType, string>([
  ["text1", "Текст 1"],
  ["text2", "Текст 2"],
  ["img1", "Изображение 1"],
  ["img2", "Изображение 2"],
]);

const CreateSubDepartment = () => {
  const dispatch = useAppDispatch();
  const router = useRouter()
  const departments = useAppSelector((state) => state.department.departments);
  const services = useAppSelector((state) => state.service.services);
  const staff = useAppSelector((state) => state.staff.staff);

  const [title, setTitle] = useState("");
  const [selected, setSelected] = useState<{
    department: string | null;
    service: string | null;
    staff: string[];
  }>({
    department: null,
    service: null,
    staff: [],
  });

  const [contents, setContents] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(false);

  const departmentNames = useMemo(() => departments?.map((el) => el.title) ?? [], [departments]);
  const serviceNames = useMemo(() => services?.map((el) => el.name) ?? [], [services]);
  const staffNames = useMemo(() => staff?.map((el) => el.full_name) ?? [], [staff]);

  const handleSelect = useCallback(
    (type: "department" | "service" | "staff", value: any) => {
      setSelected((prev) => ({
        ...prev,
        [type]: type === "staff" ? value : value,
      }));
    },
    []
  );

  const addContent = useCallback((type: ContentType) => {
    const id = crypto.randomUUID();
    setContents((prev) => [...prev, { id, type, content: "" }]);
  }, []);

  const handleContentChange = useCallback((id: string, value: string, file?: File) => {
    setContents((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              content: file ? file.name : value,
              file,
              previewUrl: file ? URL.createObjectURL(file) : item.previewUrl,
            }
          : item
      )
    );
  }, []);

  const removeContent = useCallback((id: string) => {
    setContents((prev) => prev.filter((el) => el.id !== id));
  }, []);

  const onSubmit = useCallback(async () => {
    if (!title || !selected.department || !selected.service) {
      alert("Заполните обязательные поля");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();

      const departmentObj = departments?.find((d) => d.title === selected.department);
      const serviceObj = services?.find((s) => s.name === selected.service);
      const staffIds = staff
        ?.filter((s) => selected.staff.includes(s.full_name))
        .map((s) => s.staff_id);

      if (!departmentObj || !serviceObj) throw new Error("Неверное отделение или сервис");

      formData.append("title", title);
      formData.append("department_id", String(departmentObj.id ?? departmentObj.id));
      formData.append("service_id", String(serviceObj.service_id));
      formData.append("staff_ids", JSON.stringify(staffIds));

      contents.forEach((item) => {
        if (item.file) formData.append("files", item.file, item.file.name);
      });

      const contentForDto = contents.map(({ type, content }) => ({ type, content }));
      formData.append("content", JSON.stringify(contentForDto));

      await dispatch(createSubDepartment(formData)).unwrap();
      toast.success("Под отделение успешно создано!");

      setTitle("");
      setSelected({ department: null, service: null, staff: [] });
      setContents([]);
      router.push("/admin/department")
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Ошибка при создании");
    } finally {
      setLoading(false);
    }
  }, [title, selected, contents, dispatch, departments, services, staff]);

  return (
    <div className={styles.form}>
      <CustomInput
        width="500px"
        paddings="10px"
        placeHolder="Название"
        value={title}
        setValue={setTitle}
      />

      <CustomSelector
        width="500px"
        paddings="10px"
        title="Отделение"
        options={departmentNames}
        onSelect={(val) => handleSelect("department", val)}
      />

      <CustomSelector
        width="500px"
        paddings="10px"
        title="Услуга"
        options={serviceNames}
        onSelect={(val) => handleSelect("service", val)}
      />
      <CustomSelector
        width="500px"
        paddings="10px"
        title="Сотрудники"
        options={staffNames}
        multiple
        onMiltipleSelect={(val) => handleSelect("staff", val)}
      />

      <div className={styles.content}>
        <h3>Контент</h3>
        {contents.map((el) => (
          <div key={el.id} className={styles.contentItem}>
            <div className={styles.contentHeader}>
              <span>{contentTypeLabels.get(el.type)}</span>
              <CustomButton
                onClick={() => removeContent(el.id)}
                paddings="6px 8px"
                text="✕"
              />
            </div>

            {el.type.startsWith("text") ? (
              <CustomInput
                textarea
                placeHolder={
                  el.type === "text1" ? "Введите заголовок..." : "Введите текст..."
                }
                value={el.content}
                setValue={(val) => handleContentChange(el.id, val)}
                className={
                  el.type === "text1" ? styles.textTitle : styles.textParagraph
                }
              />
            ) : (
              <div className={styles.imageBlock}>
                <input
                  type="file"
                  accept="image/*"
                  className={styles.fileInput}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleContentChange(el.id, file.name, file);
                  }}
                />
                {el.previewUrl && (
                  <img
                    src={el.previewUrl}
                    alt="preview"
                    className={
                      el.type === "img1" ? styles.imageWide : styles.imageSquare
                    }
                  />
                )}
              </div>
            )}
          </div>
        ))}
        <div className={styles.buttons}>
          {(Array.from(contentTypeLabels.entries()) as [ContentType, string][]).map(
            ([type, label]) => (
              <CustomButton
                key={type}
                paddings="10px"
                text={label}
                onClick={() => addContent(type)}
              />
            )
          )}
        </div>
      </div>

      <CustomButton
        onClick={onSubmit}
        text={loading ? "Создание..." : "Создать поддепартамент"}
      />
    </div>
  );
};

export default CreateSubDepartment;
