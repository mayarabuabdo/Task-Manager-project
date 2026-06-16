using Microsoft.EntityFrameworkCore;
using Task_Manager.DTO;
using Task_Manager.DTO.Task;
using Task_Manager.Models;
using static System.Runtime.InteropServices.JavaScript.JSType;
namespace Task_Manager.Services
{
  public class TaskService(AppDBContext context) : ITaskService
  {
    public async Task<APIResponse> creatTask(TaskCreate task)
    {
      TaskToDo newTask = new TaskToDo()
      {
        title = task.title,
        description = task.description,
        createdAt = task.createdAt,
        statusId = task.statusId,
        priorityId = task.priorityId,
      };
      try
      {
        context.Tasks.Add(newTask);
        await context.SaveChangesAsync();
        return new APIResponse
        {
          Success = true,
          StatusCode = 200,
          Data = "New Task is Created"
        };
      }
      catch (Exception ex)
      {
        return new APIResponse
        {
          Success = false,
          StatusCode = 500,
          Data = "New Task is not created"
        };
      }
    }

    public async Task<APIResponse> UpdateTask(TaskCreate task)
    {
      var taskToUpdate = context.Tasks.FirstOrDefault(t => t.Id == task.Id);
      if (taskToUpdate != null)
      {
        taskToUpdate.title = task.title;
        taskToUpdate.description = task.description;
        taskToUpdate.statusId = task.statusId;
        taskToUpdate.priorityId = task.priorityId;
        taskToUpdate.createdAt = task.createdAt;
        await context.SaveChangesAsync();
        return new APIResponse
        {
          Success = true,
          StatusCode = 200,
          Data = "task information updated"
        };
      }

      else
        return new APIResponse
        {
          StatusCode = 500,
          Success = false,
          Error = "task info not updated"
        }
        ;
    }
    public async Task<APIResponse> getById(int taskId)
    {
      if(taskId==null || taskId == 0)
      {
        return new APIResponse
        {
          Success = false,
          StatusCode = 500,
         
        };
      }
     var taskToDelete = context.Tasks.Include(t=>t.status).Include(t=>t.priority).FirstOrDefault(t => t.Id == taskId);
      TaskResponse taskResponse = new TaskResponse()
      {
        Id= taskToDelete.Id,
        priorityId= taskToDelete.priorityId,
        statusId= taskToDelete.statusId,
        priority= taskToDelete.priority.Name,
        status= taskToDelete.status.Name,
        title= taskToDelete.title,
        createdAt= taskToDelete.createdAt,
        description= taskToDelete.description
      };
      if (taskToDelete != null)
      {
       
        return new APIResponse
        {
          Success = true,
          StatusCode = 200,
          Data = taskResponse
        };

      }
      else
      {
        return new APIResponse
        {
          Success = false,
          StatusCode = 500,
          Data = "error happen while delete task"
        };

      }
    }
    public async Task<APIResponse> deleteTask(int taskId)
    {
      var taskToDelete = context.Tasks.FirstOrDefault(t => t.Id == taskId);
      if (taskToDelete != null)
      {
        context.Tasks.Remove(taskToDelete);
        await context.SaveChangesAsync();
        return new APIResponse
        {
          Success = true,
          StatusCode = 200,
          Data = "task deleted"
        };

      }
      else
      {
        return new APIResponse
        {
          Success = false,
          StatusCode = 500,
          Data = "error happen while delete task"
        };

      }
    }

    public async Task<APIResponse> getTask(TaskQuery taskQuery)
    {
      var query = context.Tasks.Include(t=>t.status).Include(t=>t.priority).AsQueryable();

      if (taskQuery.title != null )
      {
        query = query.Where(t => t.title == taskQuery.title);
      }

      if (taskQuery.id != null)
      {
        query = query.Where(t => t.Id == taskQuery.id);
      }
      if (taskQuery.statusId != null)
      {
        query = query.Where(t => t.statusId == taskQuery.statusId);
      }
      if (taskQuery.priorityId != null)
      {
        query = query.Where(t => t.priorityId == taskQuery.priorityId);
      }
      if (taskQuery.createdAt != null)
      {
        query = query.Where(t => t.createdAt == taskQuery.createdAt);
      }
      var totalCount = await query.CountAsync();
      if (!string.IsNullOrEmpty(taskQuery.sortColumn))
      {
        bool isAscending = taskQuery.sortAscending ?? true;

        query = taskQuery.sortColumn.ToLower().Trim() switch
        {
          "title" => isAscending
              ? query.OrderBy(q => q.title)
              : query.OrderByDescending(q => q.title),

          "createdat" => isAscending
              ? query.OrderBy(q => q.createdAt)
              : query.OrderByDescending(q => q.createdAt),

          _ => query.OrderBy(q => q.Id) // default fallback
        };
      }
      var tasks = await query.Skip(taskQuery.pageSize * (taskQuery.pageNumber - 1)).Take(taskQuery.pageSize).ToListAsync();
    
      var tasksResponse = tasks.Select(task => new TaskResponse
      {
        title = task.title,
        statusId = task.statusId,
        status = task.status.Name,
        description = task.description,
        createdAt = task.createdAt,
        priority = task.priority.Name,
        priorityId = task.priorityId,
        Id = task.Id,
       
      }).ToList();
      return new APIResponse
      {
        Success = true,
        StatusCode = 200,
        Data = new
        {
          items = tasksResponse,
          totalRecords = totalCount
        }
      };
    }

  }
}
