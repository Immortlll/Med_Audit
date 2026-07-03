

帮我设计一个表


model FieldGovernanceRule {
  id                  Int      @id @default(autoincrement())
  enName              String   @unique @map("en_name") @db.VarChar(500)
  zhName              String   @map("zh_name") @db.VarChar(500)
  significance        String?
  errorRange          String?  @map("error_range")
  exceptionRange      String?  @map("exception_range")
  normalRange         String?  @map("normal_range")
  suggestion          String?
  errorExpression     String   @default("") @map("error_expression")
  exceptionExpression String   @default("") @map("exception_expression")
  normalExpression    String   @default("") @map("normal_expression")
  suggestionValue     String   @default("") @map("suggestion_value")
  createdAt           DateTime @default(now()) @map("created_at") @db.Timestamptz(6)
  updatedAt           DateTime @default(now()) @updatedAt @map("updated_at") @db.Timestamptz(6)

  @@map("field_governance_rules")
}

逐列进行分析 
首先通过表格的列名查询enName 如果没有值 可以通过大模型，获取这列的所有值 查找 异常值 给出原因 正常值是符合大多数值的特点
如果查询到数据 拿取到值  遍历每个值  errorExpression  exceptionExpression  normalExpression 根据这些表达式 将值分类 
错误值  异常值  其他  和 正常值。 
如果 errorExpression 有值 将取的值赋为x 返回true的就是 错误值。  也可以能还有其他字段 非x的值 比如 AGE<30 你就需要找同行的AGE的值 求false 或 true 
如果 exceptionExpression 有值 将取的值赋为x 返回true的就是 异常值   也可以能还有其他字段 非x的值 比如 AGE<30 你就需要找同行的AGE的值 求false 或 true 
如果 normalExpression 有值 将取的值赋为x 返回true的就是 正常值 也可以能还有其他字段 非x的值 比如 AGE<30 你就需要找同行的AGE的值 求false 或 true 
如果 都不满足 就是 其他 
建议值的取 suggestionValue
