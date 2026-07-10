/**
 * @swagger
 * tags:
 *   name: Logs
 *   description: Audit Log APIs
 */

/**
 * @swagger
 * /logs:
 *   get:
 *     summary: Get all logs
 *     tags: [Logs]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logs fetched successfully
 */

/**
 * @swagger
 * /logs/login:
 *   get:
 *     summary: Get login logs
 *     tags: [Logs]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Login logs fetched successfully
 */