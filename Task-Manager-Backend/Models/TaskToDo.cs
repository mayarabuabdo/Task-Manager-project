using Microsoft.EntityFrameworkCore.Metadata.Conventions;
using System.ComponentModel.DataAnnotations.Schema;
using Task_Manager.Enum;
namespace Task_Manager.Models
{
  public class TaskToDo
  {
   
    public int Id { get; set; }
    public string title { get; set; }
    public string description { get; set; }
    public DateTime createdAt { get; set; }
    [ForeignKey("status")]
    public int statusId { get; set; }
    public Status status { get; set; }

    [ForeignKey("priority")]
    public int priorityId { get; set; }
    public priority priority { get; set; }


  }
}
