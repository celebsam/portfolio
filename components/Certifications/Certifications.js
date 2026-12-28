import React, { useEffect } from "react";
import Image from "next/image";
import Aos from "aos";
import styles from "../../styles/Certifications.module.scss";
import { certifications } from "../../utils/data";

const Certifications = () => {
  useEffect(() => {
    Aos.init({ duration: 1000 });
  }, []);

  return (
    <section className={styles.certificationsContainer}>
      <h2>Certifications</h2>
      <p className="sectionSubtitle">
        Verified credentials and specialized training in AI evaluation and engineering.
      </p>

      <div className={styles.grid}>
        {certifications.map((cert) => (
          <div className={styles.card} key={cert.id} data-aos="fade-up">
            <div className={styles.imageWrapper}>
              <Image
                src={cert.image}
                alt={`${cert.title} certificate from ${cert.issuer}`}
                width={800}
                height={500}
                objectFit="cover"
                className={styles.certImage}
              />
            </div>

            <div className={styles.content}>
              <div className={styles.headerRow}>
                <span className={styles.issuerBadge}>{cert.issuer}</span>
                <span className={styles.date}>{cert.date}</span>
              </div>

              <h3>{cert.title}</h3>
              <p className={styles.description}>{cert.description}</p>

              <div className={styles.footerRow}>
                <span className={styles.credentialId}>
                  ID: {cert.credentialId}
                </span>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.verifyLink}
                >
                  Verify Credential ↗
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
