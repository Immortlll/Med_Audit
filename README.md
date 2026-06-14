我做一个程序 

前端写到/Users/mac/Documents/project/node/yibao/src/app/page.tsx

是一个上传页面，上传csv 点击分析

后面有分析过程，后端的是写入数据库的 ， 分析之后，查看有些列是异常值，显示给你用户，用户可以勾选异常值，
够选之后，建议值的默认，也可以用户自己填写，下面有一个处理按钮，处理之后，展示给用户 用户觉得满意 就有下载的按钮。


后端接口写到 /Users/mac/Documents/project/node/yibao/src/app/api

传入csv的表格

以 /Users/mac/Documents/project/node/yibao/public/lung_cancer_examples.csv 作为参考 

分析每一列，帮我找出异常值

借助deepseek进行分析

curl https://api.deepseek.com/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${DEEPSEEK_API_KEY}" \
  -d '{
        "model": "deepseek-v4-flash",
        "messages": [
          {"role": "system", "content": "You are a helpful assistant."},
          {"role": "user", "content": "Hello!"}
        ],
        "thinking": {"type": "enabled"},
        "reasoning_effort": "high",
        "stream": false
      }'

将分析的过程 写入下面的数据表中




数据库：

CREATE TABLE travel_tasks (                                                 
    id            UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    user_input    TEXT          NOT NULL,                                     
    status        VARCHAR(20)   NOT NULL DEFAULT 'pending',
    -- pending | running | completed | failed                                 
    destination   VARCHAR(255),           
    created_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW(),                     
    updated_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW()                        
  );
                                                                              
  -- updated_at 自动更新触发器                
  CREATE OR REPLACE FUNCTION update_updated_at()                            
  RETURNS TRIGGER AS $$
  BEGIN                                                                       
    NEW.updated_at = NOW();
    RETURN NEW;                                                               
  END;            
  $$ LANGUAGE plpgsql;                                                      
                                              
  CREATE TRIGGER trg_travel_tasks_updated_at
    BEFORE UPDATE ON travel_tasks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();                        
                                              
                                                                              
  -- ═══════════════════════════════════════════════════════════════
  -- 子表                                                                     
  -- ═══════════════════════════════════════════════════════════════
  CREATE TABLE travel_task_logs (                                             
    id          BIGSERIAL     PRIMARY KEY,
    task_id     UUID          NOT NULL REFERENCES travel_tasks(id) ON DELETE
  CASCADE,                                

    step        SMALLINT      NOT NULL DEFAULT 0,                             
    -- 0=init 1=parse 2=places 3=restaurants 4=hotels 5=itinerary 6=budget
                                                                              
    log_type    VARCHAR(20)   NOT NULL DEFAULT 'log',
    -- log | step_start | step_done | result | error                        
                                                                              
    message     TEXT,                     
    payload     JSONB,                                                        
    -- log_type='result' 时，把完整 TravelPlanResult JSON 存在这里            
                                                                            
    created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()                          
  );              
                                                                              
  -- 轮询核心索引
  CREATE INDEX idx_task_logs_latest  ON travel_task_logs (task_id, id DESC);  
  CREATE INDEX idx_tasks_status      ON travel_tasks     (status, created_at
  DESC);                                                                    

