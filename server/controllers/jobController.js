import pool from "../config/db.js";

export const getJobs = async (req, res) => {
  const result = await pool.query("SELECT * FROM jobs");
  res.json(result.rows);
};

export const getJob = async (req, res) => {
  const { id } = req.params;
  const result = await pool.query("SELECT * FROM jobs WHERE id = $1", [id]);
  res.json(result.rows[0]);
};

export const createJob = async (req, res) => {
  const employerId = req.user.id;
  try {
    const {
      type,
      title,
      description,
      salary,
      location,
      company,
      companyDescription,
      contactEmail,
      contactPhone,
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO jobs
      (
        type,
        title,
        description,
        salary,
        location,
        company,
        company_description,
        contact_email,
        contact_phone,
        employer_id
      )
      VALUES
      ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
      RETURNING *;
      `,
      [
        type,
        title,
        description,
        salary,
        location,
        company,
        companyDescription,
        contactEmail,
        contactPhone,
        employerId,
      ],
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating job" });
  }
};

export const deleteJob = async (req, res) => {
  console.log("DELETE API HIT");
  console.log(req.params);
  console.log(req.body);
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM jobs WHERE id = $1 RETURNING *",
      [id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.json({
      message: "Job deleted successfully",
      job: result.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const updateJob = async (req, res) => {
  console.log("PUT API HIT");
  console.log(req.params);
  console.log(req.body);
  try {
    const { id } = req.params;
    const employerId = req.user.id;
    const {
      type,
      title,
      description,
      salary,
      location,
      company,
      company_description,
      contact_email,
      contact_phone,
    } = req.body;

    const result = await pool.query(
      `UPDATE jobs
       SET
         type = $1,
         title = $2,
         description = $3,
         salary = $4,
         location = $5,
         company = $6,
         company_description = $7,
         contact_email = $8,
         contact_phone = $9
       WHERE id = $10 AND employer_id = $11
       RETURNING *`,
      [
        type,
        title,
        description,
        salary,
        location,
        company,
        company_description,
        contact_email,
        contact_phone,
        id,
        employerId,
      ],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.json({
      message: "Job updated successfully",
      job: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};
