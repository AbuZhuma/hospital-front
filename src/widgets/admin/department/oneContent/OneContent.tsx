import { FC, useEffect } from "react"
import styles from "./styles.module.scss"
import { IOneContent } from "./types"
import { publicBackendUrl } from "@/shared/constants/url"

const OneContent: FC<IOneContent> = ({ content }) => {
      const renderContent = () => {
            switch (content.type) {
                  case "text1":
                        return <h2 className={styles.text1}>{content.content}</h2>

                  case "text2":
                        return <p className={styles.text2}>{content.content}</p>

                  case "img1":
                        return (
                              <img
                                    src={`${publicBackendUrl}${content.content}`}
                                    alt="image"
                                    className={styles.img1}
                              />
                        )

                  case "img2":
                        return (
                              <img
                                    src={`${publicBackendUrl}${content.content}`}
                                    alt="image"
                                    className={styles.img2}
                              />
                        )

                  default:
                        return null
            }
      }

      return <div className={styles.one}>{renderContent()}</div>
}

export default OneContent
