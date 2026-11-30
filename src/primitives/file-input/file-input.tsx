"use client";

import {
  FileInput as SdkFileInput,
  FileInputDropzone as SdkFileInputDropzone,
  FileInputItem as SdkFileInputItem,
  FileInputItemRemove as SdkFileInputItemRemove,
  FileInputList as SdkFileInputList,
  FileInputTrigger as SdkFileInputTrigger,
  formatFileSize,
  type FileRejection,
} from "@ui-sdk/react/file-input";
import { cx } from "../../utils/cx";
import styles from "./file-input.module.scss";

export { formatFileSize, type FileRejection };

export type FileInputVariant = "dropzone" | "button";

export interface FileInputProps {
  /** 受控文件列表 */
  value?: File[];
  /** 非受控默认文件列表 */
  defaultValue?: File[];
  /** 文件列表变更回调 */
  onValueChange?: (files: File[]) => void;
  /** 文件被拒绝（类型/体积/数量超限）时的回调 */
  onReject?: (rejected: FileRejection[]) => void;
  /** 展示形态：dropzone（拖拽投放区）或 button（轻量触发按钮） */
  variant?: FileInputVariant;
  /** 允许的文件类型（MIME / 通配符 / 扩展名），如 `["image/*", ".pdf"]` */
  accept?: string | readonly string[];
  /** 是否允许选择多个文件 */
  multiple?: boolean;
  /** 最多允许的文件数量 */
  maxFiles?: number;
  /** 单文件最大字节数 */
  maxSize?: number;
  /** 单文件最小字节数 */
  minSize?: number;
  /** 拖拽区主提示文案 */
  title?: string;
  /** 拖拽区辅助提示文案（如格式与体积说明） */
  hint?: string;
  /** 按钮触发文案 */
  buttonText?: string;
  /** 禁用态 */
  disabled?: boolean;
  /** 错误态 */
  invalid?: boolean;
  /** 必填 */
  required?: boolean;
  /** 表单字段名 */
  name?: string;
  className?: string;
}

function UploadCloudIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 15V5.5M12 5.5L8.25 9.25M12 5.5l3.75 3.75"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.75 15.25v2.25A2.25 2.25 0 0 0 7 19.75h10a2.25 2.25 0 0 0 2.25-2.25v-2.25"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FileDocIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 2.25h5.2L12.75 5.8v7.95a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V3.25a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M9 2.25V6h3.75"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RemoveIcon() {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M4 4l6 6M10 4l-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * macOS 27 内容区无玻璃文件上传控件（基于 `@ui-sdk/react/file-input`，零 WebGL）。
 *
 * 支持拖拽投放、剪贴板粘贴与系统文件选择器；内置类型/体积/数量校验拦截、
 * 拖入态正负反馈（`data-drag-accept` / `data-drag-reject`）与键盘可导航附件列表。
 */
export function FileInput({
  value,
  defaultValue,
  onValueChange,
  onReject,
  variant = "dropzone",
  accept,
  multiple = false,
  maxFiles,
  maxSize,
  minSize,
  title = "拖拽文件到此处，或点击浏览",
  hint,
  buttonText = "选择文件",
  disabled = false,
  invalid = false,
  required = false,
  name,
  className,
}: FileInputProps) {
  const autoHint =
    hint ??
    [
      accept
        ? `支持 ${Array.isArray(accept) ? accept.join(" / ") : accept}`
        : null,
      maxSize ? `单文件不超过 ${formatFileSize(maxSize)}` : null,
      maxFiles ? `最多 ${maxFiles} 个文件` : null,
    ]
      .filter(Boolean)
      .join(" · ");

  return (
    <SdkFileInput
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (files) => onValueChange(files) : undefined}
      onReject={onReject ? (rejected) => onReject(rejected) : undefined}
      accept={accept}
      multiple={multiple}
      maxFiles={maxFiles}
      maxSize={maxSize}
      minSize={minSize}
      disabled={disabled}
      required={required}
      name={name}
      className={cx(styles.root, className)}
    >
      {variant === "dropzone" ? (
        <SdkFileInputDropzone
          data-invalid={invalid ? "" : undefined}
          className={styles.dropzone}
        >
          {(state) => (
            <>
              <span className={styles.dropIcon} aria-hidden="true">
                <UploadCloudIcon />
              </span>
              <span className={styles.dropTitle}>
                {state.dragReject
                  ? "文件类型或数量不符合要求"
                  : state.dragAccept
                    ? "松开即可添加文件"
                    : title}
              </span>
              {autoHint && <span className={styles.dropHint}>{autoHint}</span>}
              <SdkFileInputTrigger
                aria-invalid={invalid || undefined}
                className={styles.triggerBtn}
              >
                {buttonText}
              </SdkFileInputTrigger>
            </>
          )}
        </SdkFileInputDropzone>
      ) : (
        <div className={styles.buttonRow}>
          <SdkFileInputTrigger
            aria-invalid={invalid || undefined}
            data-invalid={invalid ? "" : undefined}
            className={styles.triggerBtn}
          >
            <UploadCloudIcon />
            <span>{buttonText}</span>
          </SdkFileInputTrigger>
          {autoHint && <span className={styles.inlineHint}>{autoHint}</span>}
        </div>
      )}

      <SdkFileInputList aria-label="已选文件列表" className={styles.list}>
        <SdkFileInputItem className={styles.item}>
          {({ file }) => (
            <>
              <span className={styles.fileIcon} aria-hidden="true">
                <FileDocIcon />
              </span>
              <span className={styles.fileMeta}>
                <span className={styles.fileName} title={file.name}>
                  {file.name}
                </span>
                <span className={styles.fileSize}>
                  {formatFileSize(file.size)}
                </span>
              </span>
              <SdkFileInputItemRemove
                aria-label={`移除 ${file.name}`}
                className={styles.removeBtn}
              >
                <RemoveIcon />
              </SdkFileInputItemRemove>
            </>
          )}
        </SdkFileInputItem>
      </SdkFileInputList>
    </SdkFileInput>
  );
}

export default FileInput;
